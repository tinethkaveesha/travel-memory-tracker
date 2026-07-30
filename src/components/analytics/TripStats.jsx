import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { CATEGORIES } from '../../services/sampleData';
import {
  BarChart3,
  Navigation,
  Sparkles,
  MapPin,
  Camera,
  Star,
  Globe,
  Award,
  TrendingUp
} from 'lucide-react';

export default function TripStats() {
  const { routes, memories } = useTravel();

  // Computations
  const totalDistanceKm = routes.reduce((acc, r) => acc + (r.distanceKm || 0), 0);
  const totalMemories = memories.length;
  const totalPhotos = memories.filter(m => m.imageUrl).length;

  const avgRating = memories.length > 0
    ? (memories.reduce((acc, m) => acc + (m.rating || 5), 0) / memories.length).toFixed(1)
    : '5.0';

  // Category counts
  const categoryCounts = CATEGORIES.map(cat => {
    const count = memories.filter(m => m.category === cat.name).length;
    return { ...cat, count };
  });

  return (
    <div className="w-full space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-extrabold text-slate-100">
            Trip Analytics & Statistics
          </h2>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Distance */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Distance</span>
            <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800">
              <Navigation className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {totalDistanceKm.toLocaleString()} <span className="text-sm font-normal text-cyan-400">km</span>
          </p>
          <p className="text-[11px] text-slate-400">
            ≈ {(totalDistanceKm * 0.621371).toFixed(0)} miles across {routes.length} routes
          </p>
        </div>

        {/* Total Memories */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Logged Memories</span>
            <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {totalMemories} <span className="text-sm font-normal text-emerald-400">entries</span>
          </p>
          <p className="text-[11px] text-slate-400">
            Across timeline & map coordinates
          </p>
        </div>

        {/* Photos Uploaded */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Travel Photos</span>
            <div className="p-2 rounded-xl bg-pink-950 text-pink-400 border border-pink-800">
              <Camera className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {totalPhotos} <span className="text-sm font-normal text-pink-400">photos</span>
          </p>
          <p className="text-[11px] text-slate-400">
            Available in visual lightbox gallery
          </p>
        </div>

        {/* Avg Rating */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Average Experience</span>
            <div className="p-2 rounded-xl bg-amber-950 text-amber-400 border border-amber-800">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
          </div>
          <p className="text-2xl font-black text-white">
            {avgRating} <span className="text-sm font-normal text-amber-400">/ 5.0</span>
          </p>
          <p className="text-[11px] text-slate-400">
            Overall trip satisfaction score
          </p>
        </div>

      </div>

      {/* Category Breakdown Bar Progress */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <span>Activity Category Distribution</span>
        </h3>

        <div className="space-y-3">
          {categoryCounts.map((cat) => {
            const percentage = totalMemories > 0 ? Math.round((cat.count / totalMemories) * 100) : 0;
            return (
              <div key={cat.name} className="space-y-1 text-xs">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-200 flex items-center space-x-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span>{cat.name}</span>
                  </span>
                  <span className="text-slate-400">
                    {cat.count} {cat.count === 1 ? 'note' : 'notes'} ({percentage}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: cat.color
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
