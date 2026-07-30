import React from 'react';
import { useTravel } from '../../context/TravelContext';
import {
  Navigation,
  Car,
  Footprints,
  Bike,
  X,
  Clock,
  MapPin,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

export default function NavigationPanel() {
  const {
    activeNavigationRoute,
    setActiveNavigationRoute,
    navigationTravelMode,
    setNavigationTravelMode,
    recalculateNavigation
  } = useTravel();

  if (!activeNavigationRoute) return null;

  const { distanceKm, durationMins, steps, destinationName } = activeNavigationRoute;

  const formatEta = (mins) => {
    if (mins < 60) return `${mins} min`;
    const hrs = Math.floor(mins / 60);
    const m = mins % 60;
    return `${hrs} hr ${m > 0 ? `${m} min` : ''}`;
  };

  return (
    <div className="glass-panel p-4 rounded-2xl border border-cyan-500/40 shadow-2xl space-y-4 max-w-sm w-full animate-fade-in bg-slate-950/90">
      
      {/* Header & Close */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center space-x-2">
          <Navigation className="w-5 h-5 text-cyan-400 animate-pulse" />
          <h3 className="font-extrabold text-slate-100 text-sm">
            Live Route Navigation
          </h3>
        </div>
        <button
          onClick={() => setActiveNavigationRoute(null)}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Destination & ETA KPI */}
      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
        <p className="text-xs font-semibold text-cyan-300 flex items-center">
          <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
          <span className="truncate">{destinationName || 'Navigation Destination'}</span>
        </p>

        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/60">
          <div className="flex items-center space-x-1 text-emerald-400 font-bold text-sm">
            <Clock className="w-4 h-4" />
            <span>{formatEta(durationMins)}</span>
          </div>
          <span className="font-semibold text-slate-200">
            {distanceKm} km
          </span>
        </div>
      </div>

      {/* Travel Mode Toggle */}
      <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => {
            setNavigationTravelMode('driving');
            recalculateNavigation('driving');
          }}
          className={`flex items-center justify-center space-x-1 py-1.5 rounded-lg text-xs font-semibold ${
            navigationTravelMode === 'driving' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Car className="w-3.5 h-3.5" />
          <span>Drive</span>
        </button>
        <button
          onClick={() => {
            setNavigationTravelMode('walking');
            recalculateNavigation('walking');
          }}
          className={`flex items-center justify-center space-x-1 py-1.5 rounded-lg text-xs font-semibold ${
            navigationTravelMode === 'walking' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Footprints className="w-3.5 h-3.5" />
          <span>Walk</span>
        </button>
        <button
          onClick={() => {
            setNavigationTravelMode('cycling');
            recalculateNavigation('cycling');
          }}
          className={`flex items-center justify-center space-x-1 py-1.5 rounded-lg text-xs font-semibold ${
            navigationTravelMode === 'cycling' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Bike className="w-3.5 h-3.5" />
          <span>Cycle</span>
        </button>
      </div>

      {/* Turn-by-Turn Steps List */}
      {steps && steps.length > 0 && (
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Turn-by-Turn Guidance
          </p>
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-2 text-xs p-2 rounded-lg bg-slate-900/50 border border-slate-800/60"
            >
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-slate-200 font-medium leading-tight">
                  {step.instruction}
                </p>
                {step.distanceMeters > 0 && (
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    in {step.distanceMeters} meters
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Clear Navigation Button */}
      <button
        onClick={() => setActiveNavigationRoute(null)}
        className="w-full py-2 rounded-xl text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-rose-950 hover:text-rose-200 border border-rose-500/30 transition-colors"
      >
        Clear Navigation
      </button>

    </div>
  );
}
