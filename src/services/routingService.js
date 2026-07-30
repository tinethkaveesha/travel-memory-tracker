/**
 * Calculates turn-by-turn route navigation between origin and destination
 * @param {[number, number]} origin - [lat, lng]
 * @param {[number, number]} destination - [lat, lng]
 * @param {'driving'|'walking'|'cycling'} profile
 */
export async function getDirections(origin, destination, profile = 'driving') {
  if (!origin || !destination) return null;

  // OSRM Profile mapping
  const osrmProfile = profile === 'walking' ? 'foot' : profile === 'cycling' ? 'bike' : 'car';
  
  // Format for OSRM: {lng},{lat};{lng},{lat}
  const coordsString = `${origin[1]},${origin[0]};${destination[1]},${destination[0]}`;
  const url = `https://router.project-osrm.org/route/v1/${osrmProfile}/${coordsString}?overview=full&geometries=geojson&steps=true`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Routing request failed: ${res.statusText}`);
    }
    const data = await res.json();

    if (!data.routes || data.routes.length === 0) {
      throw new Error('No route found between selected points.');
    }

    const route = data.routes[0];
    const geometry = route.geometry.coordinates; // GeoJSON is [lng, lat]
    const leafletCoords = geometry.map((pt) => [pt[1], pt[0]]);

    const distanceKm = Math.round((route.distance / 1000) * 10) / 10;
    const durationMins = Math.round(route.duration / 60);

    // Extract turn-by-turn maneuvers
    const steps = [];
    if (route.legs && route.legs.length > 0) {
      route.legs[0].steps.forEach((step) => {
        if (step.maneuver) {
          const type = step.maneuver.type;
          const modifier = step.maneuver.modifier || '';
          const name = step.name ? ` onto ${step.name}` : '';
          const stepDist = Math.round(step.distance);

          let instruction = `${type.charAt(0).toUpperCase() + type.slice(1)} ${modifier}${name}`;
          if (type === 'depart') instruction = 'Start route departure';
          if (type === 'arrive') instruction = 'Arrive at destination';

          steps.push({
            instruction,
            distanceMeters: stepDist,
            location: [step.maneuver.location[1], step.maneuver.location[0]]
          });
        }
      });
    }

    return {
      coordinates: leafletCoords,
      distanceKm,
      durationMins,
      steps,
      profile
    };
  } catch (err) {
    console.error('Error fetching navigation route:', err);
    throw err;
  }
}
