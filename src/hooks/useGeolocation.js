import { useState, useEffect, useCallback } from 'react';

export function useGeolocation() {
  const [userLocation, setUserLocation] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [speed, setSpeed] = useState(null);
  const [heading, setHeading] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [followUser, setFollowUser] = useState(true);
  const [error, setError] = useState(null);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsTracking(true);
    setError(null);

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy: acc, speed: spd, heading: hd } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        setAccuracy(acc ? Math.round(acc) : null);
        setSpeed(spd ? Math.round(spd * 3.6) : 0); // Convert m/s to km/h
        setHeading(hd || 0);
        setError(null);
      },
      (err) => {
        console.warn('GPS position error:', err);
        setError(err.message || 'Unable to retrieve location.');
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );

    return watchId;
  }, []);

  const stopTracking = useCallback(() => {
    setIsTracking(false);
  }, []);

  useEffect(() => {
    let watchId;
    if (isTracking) {
      watchId = startTracking();
    }
    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [isTracking, startTracking]);

  return {
    userLocation,
    accuracy,
    speed,
    heading,
    isTracking,
    setIsTracking,
    followUser,
    setFollowUser,
    error,
    startTracking,
    stopTracking
  };
}
