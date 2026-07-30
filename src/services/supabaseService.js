import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export function isSupabaseConfigured() {
  return !!supabase;
}

export async function fetchNotesCloud() {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    console.error('Supabase fetch notes error:', error);
    return null;
  }
  return data;
}

export async function insertNoteCloud(note) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('notes')
    .insert([note])
    .select();

  if (error) {
    console.error('Supabase insert note error:', error);
    return null;
  }
  return data ? data[0] : null;
}

export async function updateNoteCloud(id, updatedFields) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('notes')
    .update(updatedFields)
    .eq('id', id)
    .select();

  if (error) {
    console.error('Supabase update note error:', error);
    return null;
  }
  return data ? data[0] : null;
}

export async function deleteNoteCloud(id) {
  if (!supabase) return false;
  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Supabase delete note error:', error);
    return false;
  }
  return true;
}

export async function fetchRoutesCloud() {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('routes')
    .select('*');

  if (error) {
    console.error('Supabase fetch routes error:', error);
    return null;
  }
  return data;
}

export async function insertRouteCloud(route) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('routes')
    .insert([route])
    .select();

  if (error) {
    console.error('Supabase insert route error:', error);
    return null;
  }
  return data ? data[0] : null;
}

export async function deleteRouteCloud(id) {
  if (!supabase) return false;
  const { error } = await supabase
    .from('routes')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Supabase delete route error:', error);
    return false;
  }
  return true;
}
