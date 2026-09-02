"""
AI-Assisted Recommendation Engine for TransitTwin.

This service does NOT automatically control or dispatch vehicles.

It evaluates possible interventions in the existing PreActionSandbox,
ranks them using the selected objective profile, and returns an
explainable recommendation for the Command Center.

Current implementation:
- Uses deterministic simulation
- Uses existing intervention candidates
- Uses existing CandidateScorer
- Uses existing PreActionSandbox
- Does not require an additional ML model

This is an optimization/recommendation layer, not autonomous control.
"""

from typing import Any, Dict, Optional

from simulation.interventions.sandbox import PreActionSandbox
from core.api_sandbox_views import SANDBOX_RESULTS_DB


class RecommendationEngine:

    PROFILE_MAP = {
        "BALANCED": "BALANCED",
        "MINIMUM_DELAY": "MINIMUM_DELAY",
        "MIN_DELAY": "MINIMUM_DELAY",
        "SAFETY_FIRST": "SAFETY_FIRST",
        "ENERGY_EFFICIENT": "ENERGY_EFFICIENT",
    }

    ACTION_LABELS = {
        "VEHICLE_REROUTE": "Reroute affected vehicle",
        "SPARE_VEHICLE_DEPLOYMENT": "Deploy spare vehicle",
        "SCHEDULE_MODIFICATION": "Modify vehicle schedule",
        "TEMPORARY_STOP_CLOSURE": "Temporarily close overcrowded stop",
    }

    @classmethod
    def analyze(
        cls,
        disruption: Any,
        profile_name: str = "BALANCED",
        horizon_minutes: int = 30,
    ) -> Dict[str, Any]:

        profile_name = cls.PROFILE_MAP.get(
            str(profile_name).upper(),
            "BALANCED"
        )

        horizon_minutes = max(5, min(int(horizon_minutes), 120))

        config = cls._build_config(horizon_minutes)

        # ---------------------------------------------------------
        # Run the EXISTING pre-action sandbox.
        #
        # This already:
        # 1. snapshots live state
        # 2. simulates baseline
        # 3. simulates disruption
        # 4. generates interventions
        # 5. simulates every candidate
        # 6. scores candidates
        # 7. ranks candidates
        # ---------------------------------------------------------

        scenario_id = cls._new_scenario_id()

        result = PreActionSandbox.run_sandbox(
            scenario_id=scenario_id,
            disruption=disruption,
            config=config,
            profile_name=profile_name,
        )

        # Store result so it can later be approved by the existing
        # SandboxApproveView.
        SANDBOX_RESULTS_DB[scenario_id] = result

        if not result.candidates:
            return {
                "success": True,
                "recommendation_available": False,
                "scenario_id": scenario_id,
                "message": "No actionable intervention was generated.",
                "profile": profile_name,
                "baseline_metrics": result.baseline_metrics,
                "disrupted_metrics": result.disrupted_metrics,
                "recommendation": None,
                "alternatives": [],
            }

        # Existing sandbox already ranks feasible candidates.
        ranked = sorted(
            result.candidates,
            key=lambda c: (
                c.feasibility_status != "FEASIBLE",
                c.score
            )
        )

        feasible = [
            candidate
            for candidate in ranked
            if candidate.feasibility_status == "FEASIBLE"
        ]

        if not feasible:
            return {
                "success": True,
                "recommendation_available": False,
                "scenario_id": scenario_id,
                "message": "No feasible intervention is currently available.",
                "profile": profile_name,
                "baseline_metrics": result.baseline_metrics,
                "disrupted_metrics": result.disrupted_metrics,
                "recommendation": None,
                "alternatives": [],
            }

        best = feasible[0]

        recommendation = cls._format_recommendation(
            best,
            result.baseline_metrics,
            result.disrupted_metrics,
            profile_name,
        )

        alternatives = [
            cls._format_candidate(candidate)
            for candidate in feasible[1:4]
        ]

        return {
            "success": True,
            "recommendation_available": True,
            "scenario_id": scenario_id,

            "profile": profile_name,

            "recommendation": recommendation,

            "alternatives": alternatives,

            "baseline_metrics": result.baseline_metrics,

            "disrupted_metrics": result.disrupted_metrics,

            "analysis": {
                "candidates_evaluated": len(result.candidates),
                "feasible_candidates": len(feasible),
                "simulation_horizon_minutes": horizon_minutes,
            },

            "operator_control": {
                "automatic_dispatch": False,
                "requires_operator_approval": True,
            },
        }

    # =============================================================
    # Helpers
    # =============================================================

    @staticmethod
    def _new_scenario_id():
        import uuid
        return str(uuid.uuid4())

    @staticmethod
    def _build_config(horizon_minutes: int):

        from datetime import timedelta
        from django.utils import timezone

        start = timezone.now()

        return {
            "start_time": start,
            "end_time": start + timedelta(
                minutes=horizon_minutes
            ),
            "timestep_seconds": 10,
            "random_seed": 42,
        }

    @classmethod
    def _format_recommendation(
        cls,
        candidate,
        baseline_metrics,
        disrupted_metrics,
        profile_name,
    ):

        delta = candidate.delta_metrics or {}

        waiting_saved = float(
            delta.get("waiting_minutes_saved", 0)
        )

        crowding_saved = float(
            delta.get("crowding_ratio_saved", 0)
        )

        energy = float(
            delta.get("energy_kwh", 0)
        )

        action = cls.ACTION_LABELS.get(
            candidate.type,
            candidate.type.replace("_", " ").title()
        )

        # ---------------------------------------------------------
        # Explain WHY the recommendation was selected.
        # ---------------------------------------------------------

        reasons = []

        if waiting_saved > 0:
            reasons.append(
                f"reduces passenger waiting by approximately "
                f"{waiting_saved:.1f} minutes"
            )

        if crowding_saved > 0:
            reasons.append(
                f"reduces peak crowding by approximately "
                f"{crowding_saved * 100:.1f}%"
            )

        if energy > 0:
            reasons.append(
                f"adds approximately {energy:.1f} kWh of energy use"
            )

        if not reasons:
            reasons.append(
                "provides the best feasible score under the selected "
                "optimization objective"
            )

        # Confidence is an explainability indicator, NOT a probability.
        confidence = cls._confidence(
            candidate,
            disrupted_metrics,
        )

        return {
            "candidate_id": candidate.id,

            "action": action,

            "action_type": candidate.type,

            "priority": cls._priority(
                candidate,
                disrupted_metrics
            ),

            "score": round(float(candidate.score), 4),

            "confidence": confidence,

            "reason": "The system recommends this intervention because it "
                      + ", ".join(reasons) + ".",

            "detailed_explanation": candidate.explanation,

            "parameters": candidate.parameters,

            "route": candidate.route,

            "impact": {
                "waiting_minutes_saved": round(
                    waiting_saved,
                    2
                ),

                "crowding_ratio_reduction": round(
                    crowding_saved,
                    4
                ),

                "energy_kwh": round(
                    energy,
                    2
                ),

                "accessibility_preserved": delta.get(
                    "accessibility_preserved",
                    True
                ),
            },

            "requires_operator_approval": True,
        }

    @classmethod
    def _format_candidate(cls, candidate):

        delta = candidate.delta_metrics or {}

        return {
            "candidate_id": candidate.id,

            "action": cls.ACTION_LABELS.get(
                candidate.type,
                candidate.type.replace("_", " ").title()
            ),

            "action_type": candidate.type,

            "rank": candidate.rank,

            "score": round(
                float(candidate.score),
                4
            ),

            "feasibility": candidate.feasibility_status,

            "explanation": candidate.explanation,

            "impact": {
                "waiting_minutes_saved": round(
                    float(
                        delta.get(
                            "waiting_minutes_saved",
                            0
                        )
                    ),
                    2
                ),

                "crowding_ratio_reduction": round(
                    float(
                        delta.get(
                            "crowding_ratio_saved",
                            0
                        )
                    ),
                    4
                ),

                "energy_kwh": round(
                    float(
                        delta.get(
                            "energy_kwh",
                            0
                        )
                    ),
                    2
                ),
            },
        }

    @staticmethod
    def _priority(candidate, disrupted_metrics):

        crowding = float(
            disrupted_metrics.get(
                "max_crowding_ratio",
                0
            )
        )

        if crowding >= 1.20:
            return "CRITICAL"

        if crowding >= 1.00:
            return "HIGH"

        if crowding >= 0.85:
            return "MEDIUM"

        return "LOW"

    @staticmethod
    def _confidence(candidate, disrupted_metrics):

        """
        This is a heuristic confidence indicator.

        It is NOT an ML probability.

        It communicates how strongly the recommended candidate
        improves the simulated disrupted state.
        """

        delta = candidate.delta_metrics or {}

        delay_saved = max(
            0,
            float(
                delta.get(
                    "waiting_minutes_saved",
                    0
                )
            )
        )

        crowding_saved = max(
            0,
            float(
                delta.get(
                    "crowding_ratio_saved",
                    0
                )
            )
        )

        score = 0.50

        if delay_saved > 10:
            score += 0.15

        if delay_saved > 30:
            score += 0.10

        if crowding_saved > 0.10:
            score += 0.10

        if crowding_saved > 0.25:
            score += 0.10

        return f"{min(score, 0.95) * 100:.0f}%"
