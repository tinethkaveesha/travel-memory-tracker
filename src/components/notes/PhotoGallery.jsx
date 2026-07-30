import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import { Image as ImageIcon, MapPin, Calendar, ExternalLink, X, Star } from 'lucide-react';

export default function PhotoGallery() {
  const { memories, focusOnLocation, setSelectedMemory } = useTravel();

  const [activeLightbox, setActiveLightbox] = useState(null);

  // Filter memories that have image URLs
  const photoMemories = memories.filter(m => m.imageUrl && m.imageUrl.trim() !== '');

  const handleOpenMap = (mem) => {
    setSelectedMemory(mem);
    focusOnLocation(mem.lat, mem.lng, 14);
    setActiveLightbox(null);
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-6 h-6 text-pink-400" />
          <h2 className="text-xl font-extrabold text-slate-100">
            Travel Photo Gallery
          </h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-950 text-pink-300 border border-pink-800/60 font-semibold">
            {photoMemories.length} Photos
          </span>
        </div>
      </div>

      {/* Grid */}
      {photoMemories.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-800 glass-panel">
          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-300">No travel photos yet</h3>
          <p className="text-xs text-slate-500 mt-1">
            Add images to your memory notes to showcase your visual travel diary here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photoMemories.map((mem) => (
            <div
              key={mem.id}
              onClick={() => setActiveLightbox(mem)}
              className="group relative h-64 rounded-2xl overflow-hidden glass-card cursor-pointer border border-slate-800/80 shadow-lg"
            >
              <img
                src={mem.imageUrl}
                alt={mem.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80';
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity flex flex-col justify-end p-4 text-white">
                
                <span className="text-[10px] uppercase font-bold text-pink-400 tracking-wider">
                  {mem.category}
                </span>
                
                <h3 className="font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {mem.title}
                </h3>
                
                {mem.locationName && (
                  <p className="flex items-center text-[11px] text-slate-300 font-medium mt-0.5">
                    <MapPin className="w-3 h-3 mr-1 text-cyan-400 flex-shrink-0" />
                    <span className="truncate">{mem.locationName}</span>
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-fade-in">
          <div className="relative max-w-4xl w-full glass-panel rounded-3xl border border-slate-700/80 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
            
            {/* Close button */}
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image View */}
            <div className="md:w-3/5 bg-slate-950 flex items-center justify-center p-2 min-h-[300px]">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.title}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>

            {/* Right Details Panel */}
            <div className="md:w-2/5 p-6 space-y-4 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-pink-950 text-pink-300 border border-pink-800/60">
                    {activeLightbox.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {activeLightbox.date}
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-100">
                  {activeLightbox.title}
                </h2>

                {activeLightbox.locationName && (
                  <p className="flex items-center text-xs text-cyan-400 font-semibold">
                    <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
                    <span>{activeLightbox.locationName}</span>
                  </p>
                )}

                <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
                  {activeLightbox.description}
                </p>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <button
                  onClick={() => handleOpenMap(activeLightbox)}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs shadow-lg shadow-cyan-500/25"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Show Location on Interactive Map</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
