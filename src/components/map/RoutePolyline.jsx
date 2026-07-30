import React from 'react';
import { Polyline, Popup, Tooltip } from 'react-leaflet';
import { useTravel } from '../../context/TravelContext';
import { Route as RouteIcon, Navigation, Info } from 'lucide-react';

export default function RoutePolyline({ route }) {
  const { selectedRouteId, setSelectedRouteId } = useTravel();

  if (!route.visible || !route.coordinates || route.coordinates.length === 0) {
    return null;
  }

  const isSelected = selectedRouteId === route.id;
  const mainColor = route.color || '#0ea5e9';

  return (
    <React.Fragment>
      {/* Outer glow line if selected */}
      {isSelected && (
        <Polyline
          positions={route.coordinates}
          pathOptions={{
            color: mainColor,
            weight: 10,
            opacity: 0.35,
            lineCap: 'round',
            lineJoin: 'round'
          }}
        />
      )}

      {/* Primary Route Polyline */}
      <Polyline
        positions={route.coordinates}
        pathOptions={{
          color: mainColor,
          weight: isSelected ? 5 : 3.5,
          opacity: isSelected ? 0.95 : 0.75,
          dashArray: isSelected ? '8, 8' : null,
          lineCap: 'round',
          lineJoin: 'round'
        }}
        eventHandlers={{
          click: () => {
            setSelectedRouteId(isSelected ? null : route.id);
          }
        }}
      >
        <Tooltip sticky direction="top" opacity={0.9}>
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-100">
            <RouteIcon className="w-3.5 h-3.5" style={{ color: mainColor }} />
            <span>{route.name}</span>
            <span className="text-[10px] opacity-75 font-normal">({route.distanceKm} km)</span>
          </div>
        </Tooltip>

        <Popup>
          <div className="w-52 space-y-1.5 p-1 text-slate-100 font-sans">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-1">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: mainColor }}
              />
              <h4 className="font-bold text-sm truncate">{route.name}</h4>
            </div>

            <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
              {route.description}
            </p>

            <div className="flex items-center justify-between text-xs text-cyan-400 font-semibold pt-1 border-t border-slate-800">
              <span className="flex items-center space-x-1">
                <Navigation className="w-3.5 h-3.5" />
                <span>{route.distanceKm} Total km</span>
              </span>
              <span className="text-[10px] text-slate-400">
                {route.coordinates.length} points
              </span>
            </div>
          </div>
        </Popup>
      </Polyline>
    </React.Fragment>
  );
}
