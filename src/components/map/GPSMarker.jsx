import React, { useEffect } from 'react';
import { Marker, Circle, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Navigation } from 'lucide-react';

/**
 * Creates custom pulsing GPS icon
 */
function createGPSIcon(heading = 0) {
  const svgHtml = `
    <div style="
      width: 28px;
      height: 28px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        position: absolute;
        width: 28px;
        height: 28px;
        background-color: rgba(14, 165, 233, 0.4);
        border-radius: 50%;
        animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
      "></div>
      <div style="
        width: 16px;
        height: 16px;
        background-color: #0ea5e9;
        border: 3px solid #ffffff;
        border-radius: 50%;
        box-shadow: 0 0 12px rgba(14, 165, 233, 0.8);
      "></div>
    </div>
  `;

  return L.divIcon({
    html: svgHtml,
    className: 'gps-live-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
}

export default function GPSMarker({ location, accuracy, speed, followUser }) {
  const map = useMap();

  useEffect(() => {
    if (location && followUser) {
      map.panTo([location.lat, location.lng], { animate: true });
    }
  }, [location, followUser, map]);

  if (!location) return null;

  const icon = createGPSIcon();

  return (
    <React.Fragment>
      {/* Accuracy Radius Circle */}
      {accuracy && accuracy > 0 && (
        <Circle
          center={[location.lat, location.lng]}
          radius={accuracy}
          pathOptions={{
            color: '#0ea5e9',
            fillColor: '#0ea5e9',
            fillOpacity: 0.12,
            weight: 1,
            dashArray: '4, 4'
          }}
        />
      )}

      {/* Live GPS Marker */}
      <Marker position={[location.lat, location.lng]} icon={icon}>
        <Popup className="gps-info-popup">
          <div className="p-2 space-y-1 text-slate-100 font-sans text-xs">
            <div className="flex items-center space-x-1 font-bold text-cyan-400">
              <Navigation className="w-3.5 h-3.5" />
              <span>Your Live GPS Position</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Lat: {location.lat.toFixed(5)}, Lng: {location.lng.toFixed(5)}
            </p>
            {accuracy && (
              <p className="text-[10px] text-slate-400">
                Accuracy: ±{accuracy} meters
              </p>
            )}
            {speed !== null && (
              <p className="text-[10px] text-emerald-400 font-semibold">
                Speed: {speed} km/h
              </p>
            )}
          </div>
        </Popup>
      </Marker>
    </React.Fragment>
  );
}
