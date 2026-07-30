import { INITIAL_ROUTES, INITIAL_MEMORIES } from './sampleData';
import { isSupabaseConfigured, fetchNotesCloud, insertNoteCloud, fetchRoutesCloud, insertRouteCloud } from './supabaseService';

const ROUTES_KEY = 'travel_memory_tracker_routes_v2';
const MEMORIES_KEY = 'travel_memory_tracker_memories_v2';
const THEME_KEY = 'travel_memory_tracker_theme_v2';

export function loadSavedRoutes() {
  try {
    const data = localStorage.getItem(ROUTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Error loading routes from LocalStorage:', err);
    return [];
  }
}

export function saveRoutes(routes) {
  try {
    localStorage.setItem(ROUTES_KEY, JSON.stringify(routes));
  } catch (err) {
    console.error('Error saving routes to LocalStorage:', err);
  }
}

export function loadSavedMemories() {
  try {
    const data = localStorage.getItem(MEMORIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Error loading memories from LocalStorage:', err);
    return [];
  }
}

export function saveMemories(memories) {
  try {
    localStorage.setItem(MEMORIES_KEY, JSON.stringify(memories));
  } catch (err) {
    console.error('Error saving memories to LocalStorage:', err);
  }
}

export function loadSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    console.error('Error saving theme to LocalStorage:', err);
  }
}

export function exportTravelData(routes, memories) {
  const data = {
    exportDate: new Date().toISOString(),
    version: '2.0',
    routes: routes || [],
    memories: memories || []
  };

  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `travel-journal-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
