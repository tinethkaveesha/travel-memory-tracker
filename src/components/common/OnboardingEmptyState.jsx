import React from 'react';
import { useTravel } from '../../context/TravelContext';
import {
  Compass,
  Navigation,
  Upload,
  Plus,
  Search,
  Sparkles,
  MapPin,
  ShieldCheck
} from 'lucide-react';

export default function OnboardingEmptyState() {
  const {
    setIsAddNoteModalOpen,
    setIsUploadRouteModalOpen,
    setIsGpsActive,
    setPickedLocation,
    setEditingMemory
  } = useTravel();

  return (
    <div className="w-full glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6 animate-fade-in my-auto">
      
      {/* Welcome Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/30 mb-2">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Compass className="w-8 h-8 text-cyan-400 animate-spin-slow" />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Welcome to <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Travel Memory Tracker</span>
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed">
          Your personal digital travel journal and navigation companion. Start exploring, tracking real-time GPS routes, and logging your memories cleanly.
        </p>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Clean State & Cloud Storage Ready</span>
        </div>
      </div>

      {/* Onboarding Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        
        {/* Turn on GPS */}
        <div
          onClick={() => setIsGpsActive(true)}
          className="group glass-card p-5 rounded-2xl border border-slate-800/80 cursor-pointer hover:border-cyan-500/50 space-y-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-cyan-300">
              Live GPS Tracking
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Enable real-time position tracking with live speed & accuracy indicator.
            </p>
          </div>
          <span className="inline-flex items-center text-xs font-semibold text-cyan-400 group-hover:underline">
            Enable GPS →
          </span>
        </div>

        {/* Search & Navigate */}
        <div
          onClick={() => {
            const searchInput = document.getElementById('main-location-search');
            if (searchInput) searchInput.focus();
          }}
          className="group glass-card p-5 rounded-2xl border border-slate-800/80 cursor-pointer hover:border-emerald-500/50 space-y-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-emerald-300">
              Search & Navigate
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Find destinations & calculate turn-by-turn routes with distance & ETA.
            </p>
          </div>
          <span className="inline-flex items-center text-xs font-semibold text-emerald-400 group-hover:underline">
            Search Places →
          </span>
        </div>

        {/* Import KML/KMZ */}
        <div
          onClick={() => setIsUploadRouteModalOpen(true)}
          className="group glass-card p-5 rounded-2xl border border-slate-800/80 cursor-pointer hover:border-indigo-500/50 space-y-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-indigo-300">
              Import KML / KMZ
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Upload custom travel routes from Google Earth or GPS loggers.
            </p>
          </div>
          <span className="inline-flex items-center text-xs font-semibold text-indigo-400 group-hover:underline">
            Upload Route →
          </span>
        </div>

        {/* Log First Note */}
        <div
          onClick={() => {
            setEditingMemory(null);
            setPickedLocation(null);
            setIsAddNoteModalOpen(true);
          }}
          className="group glass-card p-5 rounded-2xl border border-slate-800/80 cursor-pointer hover:border-pink-500/50 space-y-3 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-pink-950 text-pink-400 border border-pink-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-pink-300">
              Log First Memory
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Create a custom travel memory with date, description & photo.
            </p>
          </div>
          <span className="inline-flex items-center text-xs font-semibold text-pink-400 group-hover:underline">
            Create Note →
          </span>
        </div>

      </div>

    </div>
  );
}
