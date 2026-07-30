import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  loadSavedRoutes,
  saveRoutes,
  loadSavedMemories,
  saveMemories,
  loadSavedTheme,
  saveTheme
} from '../services/storageService';
import { useGeolocation } from '../hooks/useGeolocation';
import { getDirections } from '../services/routingService';
import { isSupabaseConfigured } from '../services/supabaseService';
import { checkFirebaseActive } from '../services/firebaseService';

const TravelContext = createContext();

export function TravelProvider({ children }) {
  const [routes, setRoutes] = useState(() => loadSavedRoutes());
  const [memories, setMemories] = useState(() => loadSavedMemories());
  const [theme, setTheme] = useState(() => loadSavedTheme());

  // Navigation & View State
  const [activeTab, setActiveTab] = useState('map'); // 'map', 'timeline', 'notes', 'gallery', 'analytics'
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [selectedMemory, setSelectedMemory] = useState(null);

  // Map configuration
  const [mapTileStyle, setMapTileStyle] = useState('dark'); // 'dark', 'light', 'satellite'
  const [mapCenter, setMapCenter] = useState([37.7749, -122.4194]);
  const [mapZoom, setMapZoom] = useState(3);

  // GPS Tracking State
  const {
    userLocation,
    accuracy: gpsAccuracy,
    speed: gpsSpeed,
    isTracking: isGpsActive,
    setIsTracking: setIsGpsActive,
    followUser,
    setFollowUser,
    error: gpsError
  } = useGeolocation();

  // Search Pin State
  const [searchPin, setSearchPin] = useState(null); // { id, displayName, lat, lng }

  // Turn-by-Turn Route Navigation State
  const [activeNavigationRoute, setActiveNavigationRoute] = useState(null);
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');

  // Modals & Interactivity State
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);
  const [editingMemory, setEditingMemory] = useState(null);
  const [isUploadRouteModalOpen, setIsUploadRouteModalOpen] = useState(false);
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState(null);

  // Location Picker State for pinning note on map
  const [isLocationPickerActive, setIsLocationPickerActive] = useState(false);
  const [pickedLocation, setPickedLocation] = useState(null);

  // Cloud Database Connection Status
  const isCloudConnected = isSupabaseConfigured() || checkFirebaseActive();
  const cloudProvider = isSupabaseConfigured() ? 'Supabase' : checkFirebaseActive() ? 'Firebase' : 'Local Storage';

  // Persist routes & memories locally
  useEffect(() => {
    saveRoutes(routes);
  }, [routes]);

  useEffect(() => {
    saveMemories(memories);
  }, [memories]);

  useEffect(() => {
    saveTheme(theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Start Navigation To Destination
  const startNavigationTo = async (destinationLat, destinationLng, destName = 'Destination', profile = navigationTravelMode) => {
    const origin = userLocation ? [userLocation.lat, userLocation.lng] : mapCenter;
    try {
      const routeData = await getDirections(origin, [destinationLat, destinationLng], profile);
      if (routeData) {
        setActiveNavigationRoute({
          ...routeData,
          destinationName: destName,
          destinationCoords: [destinationLat, destinationLng]
        });
        setActiveTab('map');
      }
    } catch (err) {
      console.error('Error starting navigation:', err);
      alert('Unable to calculate navigation route to selected location.');
    }
  };

  const recalculateNavigation = async (newProfile) => {
    if (!activeNavigationRoute) return;
    const dest = activeNavigationRoute.destinationCoords;
    if (dest) {
      await startNavigationTo(dest[0], dest[1], activeNavigationRoute.destinationName, newProfile);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addMemory = (newMemory) => {
    const created = {
      ...newMemory,
      id: 'mem-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4)
    };
    setMemories(prev => [created, ...prev]);
    setSelectedMemory(created);
    setMapCenter([created.lat, created.lng]);
    setMapZoom(13);
  };

  const updateMemory = (id, updatedData) => {
    setMemories(prev =>
      prev.map(mem => (mem.id === id ? { ...mem, ...updatedData } : mem))
    );
    if (selectedMemory && selectedMemory.id === id) {
      setSelectedMemory(prev => ({ ...prev, ...updatedData }));
    }
  };

  const deleteMemory = (id) => {
    setMemories(prev => prev.filter(mem => mem.id !== id));
    if (selectedMemory && selectedMemory.id === id) {
      setSelectedMemory(null);
    }
  };

  const addRoute = (newRoute) => {
    setRoutes(prev => [newRoute, ...prev]);
    if (newRoute.coordinates && newRoute.coordinates.length > 0) {
      const midIdx = Math.floor(newRoute.coordinates.length / 2);
      setMapCenter(newRoute.coordinates[midIdx]);
      setMapZoom(9);
    }
  };

  const toggleRouteVisibility = (id) => {
    setRoutes(prev =>
      prev.map(r => (r.id === id ? { ...r, visible: !r.visible } : r))
    );
  };

  const deleteRoute = (id) => {
    setRoutes(prev => prev.filter(r => r.id !== id));
    setMemories(prev =>
      prev.map(mem => (mem.routeId === id ? { ...mem, routeId: null } : mem))
    );
    if (selectedRouteId === id) {
      setSelectedRouteId(null);
    }
  };

  const focusOnLocation = (lat, lng, zoom = 14) => {
    setMapCenter([lat, lng]);
    setMapZoom(zoom);
    setActiveTab('map');
  };

  return (
    <TravelContext.Provider
      value={{
        routes,
        memories,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        selectedRouteId,
        setSelectedRouteId,
        selectedMemory,
        setSelectedMemory,
        mapTileStyle,
        setMapTileStyle,
        mapCenter,
        setMapCenter,
        mapZoom,
        setMapZoom,
        userLocation,
        gpsAccuracy,
        gpsSpeed,
        isGpsActive,
        setIsGpsActive,
        followUser,
        setFollowUser,
        gpsError,
        searchPin,
        setSearchPin,
        activeNavigationRoute,
        setActiveNavigationRoute,
        navigationTravelMode,
        setNavigationTravelMode,
        startNavigationTo,
        recalculateNavigation,
        isCloudConnected,
        cloudProvider,
        isAddNoteModalOpen,
        setIsAddNoteModalOpen,
        editingMemory,
        setEditingMemory,
        isUploadRouteModalOpen,
        setIsUploadRouteModalOpen,
        deleteConfirmTarget,
        setDeleteConfirmTarget,
        isLocationPickerActive,
        setIsLocationPickerActive,
        pickedLocation,
        setPickedLocation,
        addMemory,
        updateMemory,
        deleteMemory,
        addRoute,
        toggleRouteVisibility,
        deleteRoute,
        focusOnLocation
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }
  return context;
}
