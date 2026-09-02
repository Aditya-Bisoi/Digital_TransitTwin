import React, { useState } from 'react';
import { AlertOctagon, X, Zap, RotateCcw, MapPin, Users, Clock, ShieldAlert, Bus } from 'lucide-react';
import EvidencePhotoPicker from './EvidencePhotoPicker';

interface IncidentInjectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInject: (incidentData: any) => void;
  onReset: () => void;
  stops: any[];
  edges: any[];
  vehicles?: any[];
}

const INCIDENT_TYPES = [
  { id: 'ROAD_BLOCKAGE', label: 'Road Blockage / Closure', icon: '🚧', defaultMultiplier: 1.2 },
  { id: 'BUS_BREAKDOWN', label: 'Bus Breakdown', icon: '🚌', defaultMultiplier: 1.0 },
  { id: 'TRAFFIC_CONGESTION', label: 'Severe Traffic Congestion', icon: '🚦', defaultMultiplier: 1.3 },
  { id: 'STATION_CLOSURE', label: 'Station / Terminal Closure', icon: '⛔', defaultMultiplier: 1.5 },
  { id: 'PASSENGER_SURGE', label: 'Unexpected Passenger Surge', icon: '👥', defaultMultiplier: 2.2 },
  { id: 'LARGE_EVENT', label: 'Large Public Event / Concert', icon: '🎪', defaultMultiplier: 2.5 },
  { id: 'ACCIDENT', label: 'Traffic Accident', icon: '💥', defaultMultiplier: 1.4 },
  { id: 'WEATHER_DISRUPTION', label: 'Weather Disruption / Waterlogging', icon: '🌧️', defaultMultiplier: 1.8 },
  { id: 'EMERGENCY_EVACUATION', label: 'Emergency Evacuation', icon: '🚨', defaultMultiplier: 3.0 },
  { id: 'CUSTOM_DEMAND_SURGE', label: 'Custom Demand Surge', icon: '📈', defaultMultiplier: 2.0 },
];

export const IncidentInjectionModal: React.FC<IncidentInjectionModalProps> = ({
  isOpen,
  onClose,
  onInject,
  onReset,
  stops,
  edges,
  vehicles = [],
}) => {
  const [incidentType, setIncidentType] = useState('LARGE_EVENT');
  const [title, setTitle] = useState('Major Event near Station 12');
  const [selectedStopId, setSelectedStopId] = useState<number | string>(stops[0]?.id || 1);
  const [selectedEdgeId, setSelectedEdgeId] = useState<number | string>(edges[0]?.id || '');
  const [severity, setSeverity] = useState(4);
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [demandMultiplier, setDemandMultiplier] = useState(2.5);
  const [affectedRouteId, setAffectedRouteId] = useState<number>(4);
  const [affectedVehicleId, setAffectedVehicleId] = useState<string>('MO-BUS-B17');
  const [accessibilityImpact, setAccessibilityImpact] = useState(false);
  const [description, setDescription] = useState('Simulated high-demand surge from public gathering.');
  const [evidencePhoto, setEvidencePhoto] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleTypeChange = (typeId: string) => {
    setIncidentType(typeId);
    const item = INCIDENT_TYPES.find((t) => t.id === typeId);
    if (item) {
      setDemandMultiplier(item.defaultMultiplier);
      setTitle(`${item.label} Simulation`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedStop = stops.find((s) => s.id.toString() === selectedStopId.toString());
    const payload = {
      incident_type: incidentType,
      title: title || `${incidentType.replace(/_/g, ' ')}`,
      location_name: selectedStop ? selectedStop.name : 'Central Transit Corridor',
      location_stop_id: selectedStop ? selectedStop.id : Number(selectedStopId) || null,
      location_edge_id: selectedEdgeId ? Number(selectedEdgeId) : null,
      lat: selectedStop ? selectedStop.lat : 20.29,
      lon: selectedStop ? selectedStop.lon : 85.83,
      severity,
      severity_score: severity * 20,
      duration_minutes: Number(durationMinutes),
      demand_multiplier: Number(demandMultiplier),
      affected_route_id: Number(affectedRouteId) || 4,
      affected_vehicle_id: affectedVehicleId || null,
      accessibility_impact: accessibilityImpact,
      description,
      evidence_photo: evidencePhoto,
    };

    onInject(payload);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-rose-500/40 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_40px_rgba(244,63,94,0.25)] font-sans text-zinc-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-800 bg-gradient-to-r from-rose-950/50 to-zinc-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-xl shadow-[0_0_15px_rgba(225,29,72,0.4)]">
              ⚡
            </div>
            <div>
              <h2 className="text-base font-black tracking-wide uppercase text-white flex items-center gap-2">
                Incident Injection & What-If Creator
              </h2>
              <p className="text-xs font-mono text-zinc-400">
                Simulate hypothetical disruptions inside an isolated sandbox. Zero live mutation.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Incident Type Grid */}
          <div>
            <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">
              1. Incident Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {INCIDENT_TYPES.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => handleTypeChange(t.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs text-left transition-all ${
                    incidentType === t.id
                      ? 'bg-rose-950/60 border-rose-500 text-white font-bold shadow-md shadow-rose-950'
                      : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <span className="text-base">{t.icon}</span>
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Incident Title & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1.5">
                Scenario Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
                placeholder="e.g. Major Event near Station 12"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1.5">
                Target Location / Stop
              </label>
              <select
                value={selectedStopId}
                onChange={(e) => setSelectedStopId(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
              >
                {stops.map((s) => (
                  <option key={s.id} value={s.id}>
                    📍 {s.name} (Stop #{s.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Severity & Duration & Demand Multiplier */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/60">
            <div>
              <div className="flex justify-between text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1">
                <span>Severity Level</span>
                <span className="text-rose-400">{severity} / 5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={severity}
                onChange={(e) => setSeverity(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min="5"
                max="240"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1">
                Demand Surge Multiplier
              </label>
              <input
                type="number"
                step="0.1"
                min="1.0"
                max="5.0"
                value={demandMultiplier}
                onChange={(e) => setDemandMultiplier(Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Affected Route & Vehicle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1.5">
                Affected Route
              </label>
              <select
                value={affectedRouteId}
                onChange={(e) => setAffectedRouteId(Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 9, 10, 11, 16, 19, 20].map((r) => (
                  <option key={r} value={r}>
                    Route {r} (Mo Bus Corridor)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1.5">
                Affected Vehicle (Optional)
              </label>
              <input
                type="text"
                value={affectedVehicleId}
                onChange={(e) => setAffectedVehicleId(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-100 font-mono focus:border-rose-500 focus:outline-none"
                placeholder="e.g. MO-BUS-B17"
              />
            </div>
          </div>

          {/* Photo / Evidence */}
          <EvidencePhotoPicker
            value={evidencePhoto}
            onChange={(photo) => setEvidencePhoto(photo)}
          />

          {/* Accessibility Toggle */}
          <div className="flex items-center justify-between p-3 bg-zinc-900/60 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-indigo-400" />
              <div>
                <span className="text-xs font-bold text-zinc-200">Accessibility & Wheelchair Constraint</span>
                <p className="text-[10px] text-zinc-400">Mark if step-free access is severely degraded</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={accessibilityImpact}
              onChange={(e) => setAccessibilityImpact(e.target.checked)}
              className="w-4 h-4 accent-indigo-500 cursor-pointer rounded"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 text-xs font-mono font-bold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Scenario</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-mono font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-mono font-black shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                <span>INJECT INCIDENT</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IncidentInjectionModal;
