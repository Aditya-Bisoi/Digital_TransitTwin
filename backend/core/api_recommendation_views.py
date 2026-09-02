from rest_framework.views import APIView
from rest_framework.response import Response

from core.api_disruption_views import DISRUPTIONS_DB
from simulation.interventions.recommendation_engine import (
    RecommendationEngine,
)


class RecommendationAnalyzeView(APIView):

    def post(self, request):

        data = request.data

        disruption_id = data.get("disruption_id")

        if disruption_id is None:
            return Response(
                {
                    "success": False,
                    "error": "disruption_id is required."
                },
                status=400,
            )

        try:
            disruption_id = int(disruption_id)
        except (TypeError, ValueError):

            return Response(
                {
                    "success": False,
                    "error": "disruption_id must be an integer."
                },
                status=400,
            )

        disruption = DISRUPTIONS_DB.get(disruption_id)

        if disruption is None:

            return Response(
                {
                    "success": False,
                    "error": "Disruption not found."
                },
                status=404,
            )

        profile = data.get(
            "objective_profile",
            "BALANCED"
        )

        horizon = data.get(
            "horizon_minutes",
            30
        )

        try:
            horizon = int(horizon)
        except (TypeError, ValueError):

            return Response(
                {
                    "success": False,
                    "error": "horizon_minutes must be an integer."
                },
                status=400,
            )

        try:

            result = RecommendationEngine.analyze(
                disruption=disruption,
                profile_name=profile,
                horizon_minutes=horizon,
            )

            return Response(result)

        except Exception as exc:

            # Keep technical details out of the frontend.
            print(
                "Recommendation engine error:",
                repr(exc)
            )

            return Response(
                {
                    "success": False,
                    "error": (
                        "Recommendation analysis failed. "
                        "Please run the simulation again."
                    ),
                },
                status=500,
            )
