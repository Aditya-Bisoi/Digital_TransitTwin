import React, { useState } from 'react';
import {
  BrainCircuit,
  Zap,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  BatteryCharging,
  Users,
  CheckCircle2,
  Sliders,
  Play,
  RotateCw,
  Scale,
  Clock,
} from 'lucide-react';

interface AIRecommendationCardProps {
  onSimulate?: (rec: any) => void;
  onApplyToScenario?: (rec: any) => void;
  onOpenComparison?: () => void;
  activeScenarioId?: string | null;
  className?: string;
}

const PROFILES = [
  { id: 'BALANCED', label: 'Balanced', icon: '⚖️' },
  { id: 'MINIMUM_DELAY', label: 'Min Delay', icon: '⏱️' },
  { id: 'SAFETY_FIRST', label: 'Safety First', icon: '🛡️' },
  { id: 'ENERGY_EFFICIENT', label: 'Energy Efficient', icon: '🔋' },
  { id: 'ACCESSIBILITY_FIRST', label: 'Accessibility', icon: '♿' },
];

export const AIRecommendationCard: React.FC<AIRecommendationCardProps> = ({
  onSimulate,
  onApplyToScenario,
  onOpenComparison,
  activeScenarioId,
  className = '',
}) => {
  const [profile, setProfile] = useState('BALANCED');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendationData, setRecommendationData] = useState<any>(null);

  const fetchRecommendations = async (selectedProfile = profile) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/v1/recommendations/analyze/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          objective_profile: selectedProfile,
          scenario_id: activeScenarioId,
        }),
      });
      const data = await res.json();
      setRecommendationData(data);
    } catch (err) {
      console.error('Failed to fetch recommendations:', err);
    }
    setIsLoading(false);
  };

  React.useEffect(() => {
    fetchRecommendations(profile);
  }, [profile, activeScenarioId]);

  const primary = recommendationData?.primary_recommendation;
  const alternative = recommendationData?.alternative_recommendation;

  return (
    <div className={`bg-zinc-950 border border-indigo-500/40 rounded-2xl p-5 font-sans text-zinc-100 shadow-2xl shadow-indigo-950/40 ${className}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-2">
              AI Decision Engine
            </h3>
            <p className="text-[10px] font-mono text-zinc-400">
              Multi-criteria optimization for operator decision support
            </p>
          </div>
        </div>

        <button
          onClick={() => fetchRecommendations()}
          disabled={isLoading}
          className="flex items-center gap-1 text-[10px] font-mono font-bold bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/60 px-2.5 py-1 rounded-lg transition-colors text-zinc-300 disabled:opacity-50"
        >
          <RotateCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Analyze Network</span>
        </button>
      </div>

      {/* Profile Selector */}
      <div className="mt-3.5">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-1.5">
          <span>Optimization Objective</span>
          <span className="text-indigo-400">{profile}</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
          {PROFILES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setProfile(p.id);
                fetchRecommendations(p.id);
              }}
              className={`px-2 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all text-center flex items-center justify-center gap-1 ${
                profile === p.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950 border border-indigo-400'
                  : 'bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 border border-zinc-800/80'
              }`}
            >
              <span>{p.icon}</span>
              <span className="truncate">{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Primary Recommendation Card */}
      {primary ? (
        <div className="mt-4 bg-gradient-to-br from-indigo-950/40 via-zinc-900/60 to-zinc-950 border border-indigo-500/30 rounded-xl p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/30">
                RECOMMENDED ACTION
              </span>
              <h4 className="text-sm font-black text-white mt-1.5">{primary.title}</h4>
            </div>
            <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-500/50">
              PRIORITY: {primary.priority}
            </span>
          </div>

          {/* Reason Section */}
          <div className="bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-800/60 text-xs text-zinc-300 font-sans">
            <span className="font-mono font-bold text-[10px] uppercase text-zinc-400 block mb-1">
              Reason & Diagnosis:
            </span>
            <p className="leading-relaxed text-[11px] text-zinc-200">{primary.reason}</p>
          </div>

          {/* Impact Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
            <div className="bg-zinc-950/80 p-2 rounded-lg border border-zinc-800/60">
              <span className="text-[9px] text-zinc-500 uppercase block">Passenger Delay</span>
              <div className="text-xs font-black text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                <TrendingDown className="w-3 h-3" />
                <span>{primary.impact.passenger_delay_pct}%</span>
              </div>
            </div>

            <div className="bg-zinc-950/80 p-2 rounded-lg border border-zinc-800/60">
              <span className="text-[9px] text-zinc-500 uppercase block">Crowding Relief</span>
              <div className="text-xs font-black text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                <TrendingDown className="w-3 h-3" />
                <span>{primary.impact.crowding_reduction_pct}%</span>
              </div>
            </div>

            <div className="bg-zinc-950/80 p-2 rounded-lg border border-zinc-800/60">
              <span className="text-[9px] text-zinc-500 uppercase block">Safety Risk</span>
              <div className="text-xs font-black text-cyan-400 flex items-center justify-center gap-1 mt-0.5">
                <ShieldCheck className="w-3 h-3" />
                <span>{primary.impact.safety_risk_pct}%</span>
              </div>
            </div>

            <div className="bg-zinc-950/80 p-2 rounded-lg border border-zinc-800/60">
              <span className="text-[9px] text-zinc-500 uppercase block">Energy Impact</span>
              <div className="text-xs font-black text-amber-400 flex items-center justify-center gap-1 mt-0.5">
                <BatteryCharging className="w-3 h-3" />
                <span>{primary.impact.energy_impact_pct}%</span>
              </div>
            </div>
          </div>

          {/* Alternative Suggestion Pill */}
          {alternative && (
            <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800/80 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">Alternative:</span>
                <span className="text-zinc-300 font-bold">{alternative.title}</span>
              </div>
              <span className="text-[10px] text-indigo-400">Score: {alternative.score}</span>
            </div>
          )}

          {/* Action CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-zinc-800">
            {onSimulate && (
              <button
                onClick={() => onSimulate(primary)}
                className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-mono font-bold rounded-lg border border-zinc-700 transition-colors flex items-center justify-center gap-1.5"
              >
                <Play className="w-3 h-3 text-indigo-400" />
                <span>Simulate</span>
              </button>
            )}

            {onApplyToScenario && (
              <button
                onClick={() => onApplyToScenario(primary)}
                className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold rounded-lg shadow-md shadow-indigo-950 transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Apply to Scenario</span>
              </button>
            )}

            {onOpenComparison && (
              <button
                onClick={onOpenComparison}
                className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-cyan-300 text-xs font-mono font-bold rounded-lg border border-cyan-500/30 transition-colors flex items-center justify-center gap-1.5"
              >
                <Scale className="w-3.5 h-3.5 text-cyan-400" />
                <span>What-If Compare</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-6 text-center text-zinc-500 text-xs font-mono">
          Analyzing digital-twin topology and demand flow...
        </div>
      )}
    </div>
  );
};

export default AIRecommendationCard;
