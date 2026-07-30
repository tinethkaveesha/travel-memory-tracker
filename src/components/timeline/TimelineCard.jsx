import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { CATEGORIES } from '../../services/sampleData';
import {
  Calendar,
  MapPin,
  Star,
  Edit3,
  Trash2,
  ExternalLink,
  Tag,
  Sparkles
} from 'lucide-react';

export default function TimelineCard({ memory, isLast }) {
  const {
    focusOnLocation,
    setSelectedMemory,
    setEditingMemory,
    setIsAddNoteModalOpen,
    setDeleteConfirmTarget,
    routes
  } = useTravel();

  const categoryObj = CATEGORIES.find(c => c.name === memory.category) || CATEGORIES[0];
  const linkedRoute = routes.find(r => r.id === memory.routeId);

  const handleFlyToMap = () => {
    setSelectedMemory(memory);
    focusOnLocation(memory.lat, memory.lng, 14);
  };

  const handleEdit = () => {
    setEditingMemory(memory);
    setIsAddNoteModalOpen(true);
  };

  const handleDelete = () => {
    setDeleteConfirmTarget({
      type: 'memory',
      id: memory.id,
      title: memory.title
    });
  };

  return (
    <div className="relative pl-8 sm:pl-10 pb-8 group">
      
      {/* Vertical Connection Line */}
      {!isLast && (
        <span className="absolute top-5 left-3.5 sm:left-4 -ml-px h-full w-0.5 bg-gradient-to-b from-cyan-500/60 via-slate-700 to-slate-800" />
      )}

      {/* Category Icon Badge on Timeline node */}
      <div
        className="absolute top-1 left-1.5 sm:left-2 -ml-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-slate-950 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-125"
        style={{ backgroundColor: categoryObj.color || '#0ea5e9' }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-white" />
      </div>

      {/* Glass Memory Card */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800/80 shadow-lg space-y-3">
        
        {/* Top Header: Category, Date & Actions */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <span
              className="text-xs px-2.5 py-0.5 rounded-full font-semibold border text-white shadow-sm"
              style={{
                backgroundColor: `${categoryObj.color}25`,
                borderColor: `${categoryObj.color}60`,
                color: categoryObj.color
              }}
            >
              {memory.category}
            </span>
            {linkedRoute && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-cyan-300 border border-slate-700 truncate max-w-[150px]">
                {linkedRoute.name}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-slate-500" />
              {memory.date}
            </span>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleEdit}
                className="p-1 text-slate-400 hover:text-cyan-400 rounded-lg hover:bg-slate-800"
                title="Edit Note"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800"
                title="Delete Note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Optional Memory Image */}
          {memory.imageUrl && (
            <div className="md:col-span-1 h-44 rounded-xl overflow-hidden border border-slate-700/50 group/img relative">
              <img
                src={memory.imageUrl}
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105"
              />
              <button
                onClick={handleFlyToMap}
                className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-semibold space-x-1"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                <span>View on Map</span>
              </button>
            </div>
          )}

          {/* Text Content */}
          <div className={`${memory.imageUrl ? 'md:col-span-2' : 'md:col-span-3'} space-y-2 flex flex-col justify-between`}>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                {memory.title}
              </h3>
              
              {memory.locationName && (
                <p className="flex items-center text-xs text-cyan-400 font-medium mt-1">
                  <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
                  <span>{memory.locationName}</span>
                </p>
              )}

              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed whitespace-pre-line">
                {memory.description}
              </p>
            </div>

            {/* Footer Meta: Rating & Tags */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800/60 mt-2 flex-wrap gap-2">
              
              {/* Star Rating */}
              <div className="flex items-center space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < (memory.rating || 5)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Tags */}
              {memory.tags && memory.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {memory.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* View on Map Link */}
              <button
                onClick={handleFlyToMap}
                className="flex items-center space-x-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Show on Map</span>
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
