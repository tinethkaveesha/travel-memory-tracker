import React, { useEffect } from 'react';
import { MapContainer as LeafletMap, TileLayer, Polyline, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useTravel } from '../../context/TravelContext';
import MapControls from './MapControls';
import MemoryMarker from './MemoryMarker';
import RoutePolyline from './RoutePolyline';
import GPSMarker from './GPSMarker';
import LocationSearchBar from '../navigation/LocationSearchBar';
import NavigationPanel from '../navigation/NavigationPanel';
import OnboardingEmptyState from '../common/OnboardingEmptyState';
import { MapPin, Navigation, Plus, Compass } from 'lucide-react';

const TILE_LAYERS = {
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  },
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri'
  }
};

function MapViewController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center && center.length === 2 && !isNaN(center[0]) && !isNaN(center[1])) {
      map.flyTo(center, zoom, {
        duration: 1.5,
        easeLinearity: 0.25
      });
    }
  }, [center, zoom, map]);
  return null;
}

function MapClickHandler() {
  const {
    isLocationPickerActive,
    setPickedLocation,
    setIsAddNoteModalOpen,
    setIsLocationPickerActive
  } = useTravel();

  useMapEvents({
    click(e) {
      if (isLocationPickerActive) {
        const { lat, lng } = e.latlng;
        setPickedLocation({ lat, lng });
        setIsLocationPickerActive(false);
        setIsAddNoteModalOpen(true);
      }
    }
  });

  return null;
}

export default function MapContainerView() {
  const {
    routes,
    memories,
    selectedRouteId,
    mapTileStyle,
    mapCenter,
    mapZoom,
    userLocation,
    gpsAccuracy,
    gpsSpeed,
    followUser,
    searchPin,
    setSearchPin,
    activeNavigationRoute,
    startNavigationTo,
    setPickedLocation,
    setIsAddNoteModalOpen,
    setEditingMemory
  } = useTravel();

  const displayedMemories = selectedRouteId
    ? memories.filter(m => m.routeId === selectedRouteId)
    : memories;

  const hasUserData = routes.length > 0 || memories.length > 0 || searchPin || activeNavigationRoute;

  const handleFitBounds = () => {
    const points = [];
    if (userLocation) points.push([userLocation.lat, userLocation.lng]);
    memories.forEach(m => points.push([m.lat, m.lng]));
    routes.forEach(r => {
      if (r.visible && r.coordinates) {
        r.coordinates.forEach(pt => points.push(pt));
      }
    });

    if (points.length > 0) {
      const bounds = L.latLngBounds(points);
      window._travelMapInstance?.fitBounds(bounds, { padding: [50, 50] });
    }
  };

  const currentTile = TILE_LAYERS[mapTileStyle] || TILE_LAYERS.dark;

  // Search pin custom marker icon
  const searchPinIcon = L.divIcon({
    html: `<div style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.5));">
      <div style="width:28px;height:28px;background:#10b981;border:2px solid #ffffff;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#ffffff;">📍</div>
    </div>`,
    className: 'search-pin-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-2xl overflow-hidden glass-panel border border-slate-800 shadow-2xl flex flex-col">
      
      {/* Top Search Bar & Controls Overlay */}
      <div className="absolute top-4 left-4 right-16 z-[1000] flex items-center justify-between pointer-events-none">
        <div className="pointer-events-auto">
          <LocationSearchBar />
        </div>
      </div>

      <MapControls onFitBounds={handleFitBounds} />

      {/* Navigation Panel Overlay */}
      <div className="absolute bottom-4 left-4 z-[1000] max-w-sm">
        <NavigationPanel />
      </div>

      {/* Map View */}
      <LeafletMap
        center={mapCenter}
        zoom={mapZoom}
        scrollWheelZoom={true}
        zoomControl={false}
        className="w-full h-full flex-1 z-1 min-h-[500px]"
        ref={(mapInstance) => {
          if (mapInstance) {
            window._travelMapInstance = mapInstance;
          }
        }}
      >
        <TileLayer
          key={mapTileStyle}
          url={currentTile.url}
          attribution={currentTile.attribution}
          maxZoom={19}
        />

        <MapViewController center={mapCenter} zoom={mapZoom} />
        <MapClickHandler />

        {/* Live GPS User Location Marker */}
        <GPSMarker
          location={userLocation}
          accuracy={gpsAccuracy}
          speed={gpsSpeed}
          followUser={followUser}
        />

        {/* Active Navigation Polyline */}
        {activeNavigationRoute && activeNavigationRoute.coordinates && (
          <Polyline
            positions={activeNavigationRoute.coordinates}
            pathOptions={{
              color: '#10b981',
              weight: 6,
              opacity: 0.9,
              dashArray: '8, 8'
            }}
          />
        )}

        {/* Render Saved Routes */}
        {routes.map((route) => (
          <RoutePolyline key={route.id} route={route} />
        ))}

        {/* Render Saved Memory Pins */}
        {displayedMemories.map((memory) => (
          <MemoryMarker key={memory.id} memory={memory} />
        ))}

        {/* Search Pin Marker */}
        {searchPin && (
          <Marker position={[searchPin.lat, searchPin.lng]} icon={searchPinIcon}>
            <Popup className="search-pin-popup">
              <div className="w-56 p-1 space-y-2 text-slate-100 font-sans text-xs">
                <div className="flex items-center space-x-1 font-bold text-emerald-400">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{searchPin.displayName.split(',')[0]}</span>
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2">
                  {searchPin.displayName}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      startNavigationTo(searchPin.lat, searchPin.lng, searchPin.displayName.split(',')[0]);
                    }}
                    className="flex items-center space-x-1 px-2 py-1 rounded bg-emerald-600 text-white font-semibold text-[11px]"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Navigate</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingMemory(null);
                      setPickedLocation({ lat: searchPin.lat, lng: searchPin.lng });
                      setIsAddNoteModalOpen(true);
                    }}
                    className="flex items-center space-x-1 px-2 py-1 rounded bg-cyan-600 text-white font-semibold text-[11px]"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Save Note</span>
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        )}
      </LeafletMap>

      {/* Onboarding Overlay when zero user data exists */}
      {!hasUserData && (
        <div className="absolute inset-x-4 bottom-6 z-[950] pointer-events-auto">
          <OnboardingEmptyState />
        </div>
      )}

    </div>
  );
}
