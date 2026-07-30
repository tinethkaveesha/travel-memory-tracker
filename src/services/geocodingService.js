/**
 * Searches places and returns location suggestions with coordinates
 * @param {string} query
 */
export async function searchLocations(query) {
  if (!query || query.trim().length < 2) return [];

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=6&addressdetails=1`;

  try {
    const res = await fetch(url, {
      headers: {
        'Accept-Language': 'en'
      }
    });

    if (!res.ok) {
      throw new Error('Geocoding request failed');
    }

    const data = await res.json();
    return data.map((item) => ({
      id: item.place_id,
      displayName: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      type: item.type || item.class || 'location',
      address: item.address
    }));
  } catch (err) {
    console.error('Error searching locations:', err);
    return [];
  }
}
