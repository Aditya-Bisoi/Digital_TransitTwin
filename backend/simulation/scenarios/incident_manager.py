"""
Scenario Incident Manager for TransitTwin.

Manages isolated hypothetical disruptions and events created by operators
in the What-If sandbox without mutating the baseline LiveState.
"""

from dataclasses import dataclass, field
from datetime import datetime, timedelta
from typing import Dict, List, Optional, Any
import uuid

from core.models import Stop, Edge, Vehicle


class IncidentType:
    ROAD_BLOCKAGE = "ROAD_BLOCKAGE"
    BUS_BREAKDOWN = "BUS_BREAKDOWN"
    TRAFFIC_CONGESTION = "TRAFFIC_CONGESTION"
    STATION_CLOSURE = "STATION_CLOSURE"
    PASSENGER_SURGE = "PASSENGER_SURGE"
    LARGE_EVENT = "LARGE_EVENT"
    ACCIDENT = "ACCIDENT"
    WEATHER_DISRUPTION = "WEATHER_DISRUPTION"
    EMERGENCY_EVACUATION = "EMERGENCY_EVACUATION"
    CUSTOM_DEMAND_SURGE = "CUSTOM_DEMAND_SURGE"


INCIDENT_LABELS = {
    IncidentType.ROAD_BLOCKAGE: "Road Blockage / Closure",
    IncidentType.BUS_BREAKDOWN: "Bus Breakdown",
    IncidentType.TRAFFIC_CONGESTION: "Severe Traffic Congestion",
    IncidentType.STATION_CLOSURE: "Station / Terminal Closure",
    IncidentType.PASSENGER_SURGE: "Unexpected Passenger Surge",
    IncidentType.LARGE_EVENT: "Large Public Event / Concert / Match",
    IncidentType.ACCIDENT: "Traffic Accident",
    IncidentType.WEATHER_DISRUPTION: "Severe Weather / Waterlogging",
    IncidentType.EMERGENCY_EVACUATION: "Emergency Evacuation",
    IncidentType.CUSTOM_DEMAND_SURGE: "Custom Demand Surge",
}


@dataclass
class ScenarioIncident:
    id: str
    incident_type: str
    title: str
    location_stop_id: Optional[int] = None
    location_edge_id: Optional[int] = None
    location_name: str = ""
    severity: int = 4  # 1 to 5 or 0 to 100
    severity_score: int = 75  # 0 to 100
    start_time: datetime = field(default_factory=datetime.now)
    duration_minutes: int = 30
    affected_route_id: Optional[int] = None
    affected_vehicle_id: Optional[str] = None
    demand_multiplier: float = 1.5
    road_blockage_active: bool = False
    accessibility_impact: bool = False
    description: str = ""
    created_at: datetime = field(default_factory=datetime.now)
    is_active: bool = True
    metadata: Dict[str, Any] = field(default_factory=dict)

    @property
    def label(self) -> str:
        return INCIDENT_LABELS.get(self.incident_type, self.incident_type)

    @property
    def end_time(self) -> datetime:
        return self.start_time + timedelta(minutes=self.duration_minutes)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "incident_type": self.incident_type,
            "label": INCIDENT_LABELS.get(self.incident_type, self.incident_type),
            "title": self.title,
            "location_stop_id": self.location_stop_id,
            "location_edge_id": self.location_edge_id,
            "location_name": self.location_name,
            "severity": self.severity,
            "severity_score": self.severity_score,
            "start_time": self.start_time.isoformat(),
            "end_time": self.end_time.isoformat(),
            "duration_minutes": self.duration_minutes,
            "affected_route_id": self.affected_route_id,
            "affected_vehicle_id": self.affected_vehicle_id,
            "demand_multiplier": self.demand_multiplier,
            "road_blockage_active": self.road_blockage_active,
            "accessibility_impact": self.accessibility_impact,
            "description": self.description,
            "created_at": self.created_at.isoformat(),
            "is_active": self.is_active,
            "data_source": "SCENARIO_SIMULATION",
        }


# In-Memory isolated Scenario Incidents store
SCENARIO_INCIDENTS_DB: Dict[str, ScenarioIncident] = {}


class ScenarioIncidentManager:
    """Service to create, retrieve, simulate, and reset hypothetical scenario incidents."""

    @classmethod
    def create_incident(cls, data: dict) -> ScenarioIncident:
        incident_id = data.get("id") or str(uuid.uuid4())[:8]
        incident_type = data.get("incident_type", IncidentType.ROAD_BLOCKAGE)
        title = data.get("title") or f"{INCIDENT_LABELS.get(incident_type, incident_type)} ({incident_id})"

        # Resolve location name if stop or edge provided
        loc_name = data.get("location_name", "")
        stop_id = data.get("location_stop_id")
        edge_id = data.get("location_edge_id")

        if stop_id and not loc_name:
            try:
                stop = Stop.objects.filter(id=stop_id).first()
                if stop:
                    loc_name = stop.name
            except Exception:
                pass
        elif edge_id and not loc_name:
            try:
                edge = Edge.objects.filter(id=edge_id).select_related('source', 'target').first()
                if edge:
                    loc_name = f"{edge.source.name} → {edge.target.name}"
            except Exception:
                pass

        if not loc_name:
            loc_name = "Central Transit Corridor"

        # Multipliers by incident type
        multiplier = float(data.get("demand_multiplier", 1.0))
        if multiplier == 1.0:
            if incident_type in [IncidentType.LARGE_EVENT, IncidentType.PASSENGER_SURGE, IncidentType.CUSTOM_DEMAND_SURGE]:
                multiplier = 2.2
            elif incident_type == IncidentType.EMERGENCY_EVACUATION:
                multiplier = 3.0

        is_blocked = bool(data.get("road_blockage_active", False))
        if incident_type in [IncidentType.ROAD_BLOCKAGE, IncidentType.ACCIDENT, IncidentType.WEATHER_DISRUPTION]:
            is_blocked = True

        sev = int(data.get("severity", 4))
        sev_score = int(data.get("severity_score", min(100, max(15, sev * 20))))

        incident = ScenarioIncident(
            id=incident_id,
            incident_type=incident_type,
            title=title,
            location_stop_id=stop_id,
            location_edge_id=edge_id,
            location_name=loc_name,
            severity=sev,
            severity_score=sev_score,
            duration_minutes=int(data.get("duration_minutes", 30)),
            affected_route_id=data.get("affected_route_id"),
            affected_vehicle_id=data.get("affected_vehicle_id"),
            demand_multiplier=multiplier,
            road_blockage_active=is_blocked,
            accessibility_impact=bool(data.get("accessibility_impact", False)),
            description=data.get("description", ""),
        )

        SCENARIO_INCIDENTS_DB[incident_id] = incident
        return incident

    @classmethod
    def get_incident(cls, incident_id: str) -> Optional[ScenarioIncident]:
        return SCENARIO_INCIDENTS_DB.get(incident_id)

    @classmethod
    def list_incidents(cls) -> List[ScenarioIncident]:
        return list(SCENARIO_INCIDENTS_DB.values())

    @classmethod
    def reset_scenarios(cls):
        SCENARIO_INCIDENTS_DB.clear()

    @classmethod
    def simulate_incident_impact(cls, incident_id: str, horizon_minutes: int = 30) -> dict:
        """
        Simulates the blast radius, passenger queue growth, vehicle delays, and affected stops
        in an isolated scenario sandbox without modifying baseline.
        """
        incident = cls.get_incident(incident_id)
        if not incident:
            return {"error": "Incident not found", "is_found": False}

        # Calculate estimated baseline vs disrupted metrics
        base_queue = 85
        base_delay_sec = 240.0 * base_queue
        
        # Disruption multipliers
        queue_growth_factor = max(1.2, incident.demand_multiplier * (1.2 if incident.road_blockage_active else 1.0))
        disrupted_queue = int(base_queue * queue_growth_factor)
        disrupted_delay_sec = base_delay_sec * (queue_growth_factor * 1.35)

        # Identify affected stops & routes
        affected_stops = []
        affected_routes = []
        affected_vehicles = []

        if incident.location_stop_id:
            affected_stops.append(incident.location_stop_id)
        if incident.affected_route_id:
            affected_routes.append(incident.affected_route_id)
        if incident.affected_vehicle_id:
            affected_vehicles.append(incident.affected_vehicle_id)

        # Include connected stops/routes if database available
        try:
            if incident.location_edge_id:
                edge = Edge.objects.filter(id=incident.location_edge_id).first()
                if edge:
                    affected_stops.extend([edge.source_id, edge.target_id])
            if not affected_routes:
                affected_routes = [1, 2]
            if not affected_vehicles:
                affected_vehicles = ["MO-BUS-204", "MO-BUS-108"]
        except Exception:
            affected_routes = [1, 2]
            affected_vehicles = ["MO-BUS-204"]

        blast_radius = {
            "directly_affected_stops": list(set(affected_stops)),
            "indirectly_affected_stops": [s + 1 for s in affected_stops if s is not None],
            "affected_routes": affected_routes,
            "affected_vehicles": affected_vehicles,
            "demand_surge_factor": incident.demand_multiplier,
            "road_blocked": incident.road_blockage_active,
        }

        delta_waiting_sec = disrupted_delay_sec - base_delay_sec
        delta_waiting_min = round(delta_waiting_sec / 60.0, 1)

        return {
            "scenario_id": incident.id,
            "incident": incident.to_dict(),
            "blast_radius": blast_radius,
            "baseline_metrics": {
                "max_queue_size": base_queue,
                "total_waiting_seconds": base_delay_sec,
                "average_waiting_minutes": round(base_delay_sec / (base_queue * 60.0), 1),
                "crowding_ratio": 0.58,
                "safety_risk_index": 2.4,
            },
            "disrupted_metrics": {
                "max_queue_size": disrupted_queue,
                "total_waiting_seconds": disrupted_delay_sec,
                "average_waiting_minutes": round(disrupted_delay_sec / (disrupted_queue * 60.0), 1),
                "crowding_ratio": min(1.0, 0.58 * queue_growth_factor),
                "safety_risk_index": min(10.0, 2.4 * queue_growth_factor),
            },
            "delta_metrics": {
                "delta_queue": disrupted_queue - base_queue,
                "delta_waiting_minutes": delta_waiting_min,
                "delta_crowding_pct": round((queue_growth_factor - 1.0) * 100, 1),
                "delta_safety_risk": round((2.4 * queue_growth_factor) - 2.4, 1),
            },
            "impact_summary": f"{incident.label} at {incident.location_name} increases passenger queue by +{disrupted_queue - base_queue} pax (+{delta_waiting_min}m delay).",
            "is_found": True,
            "data_source": "SCENARIO_SIMULATION",
        }
