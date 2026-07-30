import React from 'react';
import { useTravel } from '../../context/TravelContext';
import {
  Route as RouteIcon,
  Eye,
  EyeOff,
  Trash2,
  Upload,
  Compass,
  Sparkles,
  Filter
} from 'lucide-react';

export default function Sidebar() {
  const {
    routes,
    memories,
    toggleRouteVisibility,
    selectedRouteId,
    setSelectedRouteId,
    setIsUploadRouteModalOpen,
    setDeleteConfirmTarget,
    focusOnLocation
  } = useTravel();

  return (
    <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col glass-panel rounded-2xl border border-slate-800 p-4 space-y-5 overflow-y-auto max-h-[calc(100vh-5rem)]">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <RouteIcon className="w-5 h-5 text-cyan-400" />
          <h2 className="font-bold text-slate-100 tracking-wide text-base">
            Travel Routes
          </h2>
        </div>
        <button
          onClick={() => setIsUploadRouteModalOpen(true)}
          className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-950 text-cyan-300 border border-cyan-700/50 hover:bg-cyan-900 transition-colors"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload KML</span>
        </button>
      </div>

      {/* Route Filter Active Banner */}
      {selectedRouteId && (
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-xs text-cyan-200">
          <div className="flex items-center space-x-2 truncate">
            <Filter className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
            <span className="truncate font-medium">Filtering by selected route</span>
          </div>
          <button
            onClick={() => setSelectedRouteId(null)}
            className="text-cyan-400 hover:text-white font-bold px-1.5 py-0.5 rounded hover:bg-cyan-900"
          >
            Clear
          </button>
        </div>
      )}

      {/* Routes List */}
      <div className="space-y-3 flex-1">
        {routes.length === 0 ? (
          <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-800 bg-slate-900/40 space-y-2">
            <Compass className="w-8 h-8 text-slate-600 mx-auto animate-spin-slow" />
            <p className="text-xs font-bold text-slate-300">No travel routes loaded</p>
            <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
              Upload a KML or KMZ file from Google Earth or GPS tracking loggers.
            </p>
            <button
              onClick={() => setIsUploadRouteModalOpen(true)}
              className="mt-2 inline-flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs text-cyan-400 font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import KML / KMZ File</span>
            </button>
          </div>
        ) : (
          routes.map((route) => {
            const isSelected = selectedRouteId === route.id;
            const routeMemoriesCount = memories.filter(m => m.routeId === route.id).length;

            return (
              <div
                key={route.id}
                className={`group relative rounded-xl p-3 border transition-all duration-200 ${
                  isSelected
                    ? 'bg-slate-800/90 border-cyan-400/80 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2.5 flex-1 min-w-0">
                    
                    {/* Route Color Marker & Visibility Toggle */}
                    <button
                      onClick={() => toggleRouteVisibility(route.id)}
                      title={route.visible ? 'Hide route on map' : 'Show route on map'}
                      className="mt-0.5 p-1 rounded-md hover:bg-slate-800 transition-colors"
                    >
                      {route.visible ? (
                        <div
                          className="w-3.5 h-3.5 rounded-full border-2 border-white/80 shadow-sm"
                          style={{ backgroundColor: route.color }}
                        />
                      ) : (
                        <EyeOff className="w-4 h-4 text-slate-600" />
                      )}
                    </button>

                    {/* Route Info */}
                    <div
                      className="cursor-pointer flex-1 min-w-0"
                      onClick={() => {
                        setSelectedRouteId(isSelected ? null : route.id);
                        if (route.coordinates && route.coordinates.length > 0) {
                          const mid = Math.floor(route.coordinates.length / 2);
                          focusOnLocation(route.coordinates[mid][0], route.coordinates[mid][1], 10);
                        }
                      }}
                    >
                      <div className="flex items-center space-x-1.5">
                        <h3 className="font-semibold text-slate-100 text-sm truncate">
                          {route.name}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                        {route.description}
                      </p>
                      
                      {/* Meta Pills */}
                      <div className="flex items-center space-x-3 mt-2 text-[11px] text-slate-400">
                        <span className="flex items-center space-x-1 text-cyan-300 font-medium">
                          <span>{route.distanceKm} km</span>
                        </span>
                        <span>•</span>
                        <span className="text-slate-300">
                          {routeMemoriesCount} {routeMemoriesCount === 1 ? 'note' : 'notes'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100">
                    <button
                      onClick={() =>
                        setDeleteConfirmTarget({
                          type: 'route',
                          id: route.id,
                          title: route.name
                        })
                      }
                      title="Delete Route"
                      className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Quick Summary Footer */}
      <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
        <span className="flex items-center space-x-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{memories.length} Memories Saved</span>
        </span>
        <span className="text-slate-500">{routes.length} Routes</span>
      </div>

    </aside>
  );
}
