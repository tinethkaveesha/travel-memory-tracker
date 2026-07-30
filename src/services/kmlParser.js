import { kml } from '@tmcw/togeojson';
import JSZip from 'jszip';

/**
 * Calculates distance between two lat/lng coordinates in kilometers (Haversine formula)
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Computes total distance of a coordinate path
 */
export function computePathDistanceKm(coords) {
  if (!coords || coords.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    total += calculateDistanceKm(
      coords[i][0],
      coords[i][1],
      coords[i + 1][0],
      coords[i + 1][1]
    );
  }
  return Math.round(total * 10) / 10;
}

/**
 * Parses KML text string into standard Route structure
 */
export function parseKMLString(kmlText, fileName = 'Uploaded Route') {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(kmlText, 'text/xml');
  const geojson = kml(xmlDoc);

  const coordinates = [];
  const waypoints = [];
  let routeName = fileName.replace(/\.(kml|kmz)$/i, '');

  if (geojson && geojson.features) {
    geojson.features.forEach((feature) => {
      if (feature.properties && feature.properties.name && !routeName) {
        routeName = feature.properties.name;
      }

      if (feature.geometry) {
        const type = feature.geometry.type;
        if (type === 'LineString') {
          // GeoJSON is [lng, lat], Leaflet needs [lat, lng]
          feature.geometry.coordinates.forEach((pt) => {
            coordinates.push([pt[1], pt[0]]);
          });
        } else if (type === 'MultiLineString') {
          feature.geometry.coordinates.forEach((line) => {
            line.forEach((pt) => {
              coordinates.push([pt[1], pt[0]]);
            });
          });
        } else if (type === 'Point') {
          const pt = feature.geometry.coordinates;
          waypoints.push({
            name: feature.properties?.name || 'Waypoint',
            description: feature.properties?.description || '',
            lat: pt[1],
            lng: pt[0]
          });
        }
      }
    });
  }

  // Fallback direct XML parsing if GeoJSON didn't find LineString
  if (coordinates.length === 0) {
    const lineStrings = xmlDoc.getElementsByTagName('LineString');
    for (let i = 0; i < lineStrings.length; i++) {
      const coordNode = lineStrings[i].getElementsByTagName('coordinates')[0];
      if (coordNode) {
        const text = coordNode.textContent.trim();
        const pts = text.split(/\s+/);
        pts.forEach((p) => {
          const parts = p.split(',');
          if (parts.length >= 2) {
            const lng = parseFloat(parts[0]);
            const lat = parseFloat(parts[1]);
            if (!isNaN(lat) && !isNaN(lng)) {
              coordinates.push([lat, lng]);
            }
          }
        });
      }
    }
  }

  const distanceKm = computePathDistanceKm(coordinates);

  // Random distinct color palette selection for uploaded routes
  const colors = ['#0ea5e9', '#10b981', '#f43f5e', '#8b5cf6', '#f59e0b', '#ec4899', '#3b82f6'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return {
    id: 'route-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
    name: routeName || 'Custom Travel Route',
    description: `Imported from ${fileName}. Contains ${coordinates.length} track points and ${waypoints.length} waypoints.`,
    color: randomColor,
    distanceKm: distanceKm,
    visible: true,
    coordinates: coordinates,
    waypoints: waypoints
  };
}

/**
 * Handles File object (either .kml or .kmz) and extracts Route object
 */
export async function parseKMLorKMZFile(file) {
  const name = file.name;
  const extension = name.split('.').pop().toLowerCase();

  if (extension === 'kmz') {
    const zip = new JSZip();
    const zipContent = await zip.loadAsync(file);
    
    // Find the main .kml file inside the zip
    let kmlFileName = Object.keys(zipContent.files).find((f) => f.endsWith('.kml'));
    if (!kmlFileName) {
      throw new Error('No .kml file found inside the KMZ archive.');
    }

    const kmlText = await zipContent.files[kmlFileName].async('string');
    return parseKMLString(kmlText, name);
  } else {
    const kmlText = await file.text();
    return parseKMLString(kmlText, name);
  }
}
