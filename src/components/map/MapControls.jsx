import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { Layers, Maximize2, MapPin, Check, X } from 'lucide-react';

export default function MapControls({ onFitBounds }) {
  const {
    mapTileStyle,
    setMapTileStyle,
    isLocationPickerActive,
    setIsLocationPickerActive,
    pickedLocation
  } = useTravel();

  const tileOptions = [
    { id: 'dark', label: 'Dark Mode' },
    { id: 'light', label: 'Light Mode' },
    { id: 'satellite', label: 'Satellite' }
  ];

  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col space-y-2">
      
      {/* Location Picker Banner overlay if picking coordinates */}
      {isLocationPickerActive && (
        <div className="glass-panel p-3 rounded-xl border border-cyan-400/60 shadow-xl flex items-center space-x-3 text-xs text-white bg-slate-950/90 animate-bounce">
          <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <div>
            <p className="font-bold text-cyan-300">Click anywhere on the map to place your memory pin!</p>
            {pickedLocation && (
              <p className="text-[11px] text-slate-300 mt-0.5">
                Selected: {pickedLocation.lat.toFixed(4)}, {pickedLocation.lng.toFixed(4)}
              </p>
            )}
          </div>
          <button
            onClick={() => setIsLocationPickerActive(false)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Map Layer Selector Pill */}
      <div className="glass-panel p-1 rounded-xl flex items-center space-x-1 shadow-lg bg-slate-950/80 border border-slate-800">
        <div className="p-1.5 text-slate-400 flex items-center space-x-1 border-r border-slate-800 pr-2 mr-1">
          <Layers className="w-4 h-4 text-cyan-400" />
        </div>
        {tileOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setMapTileStyle(opt.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              mapTileStyle === opt.id
                ? 'bg-cyan-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            {opt.label}
          </button>
        ))}
        
        {/* Fit Bounds Button */}
        <button
          onClick={onFitBounds}
          title="Fit view to show all travel routes & notes"
          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/80 border-l border-slate-800 pl-2 ml-1"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
