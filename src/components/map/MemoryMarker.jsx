import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useTravel } from '../../context/TravelContext';
import { CATEGORIES } from '../../services/sampleData';
import { Calendar, Star, Edit3, Trash2, Tag, MapPin } from 'lucide-react';

/**
 * Creates custom SVG Leaflet Icon based on category and selection
 */
function createCustomMarkerIcon(categoryName, isSelected = false) {
  const catObj = CATEGORIES.find(c => c.name === categoryName) || CATEGORIES[0];
  const color = catObj.color || '#0ea5e9';
  const size = isSelected ? 42 : 36;

  const svgHtml = `
    <div style="
      width: ${size}px;
      height: ${size}px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 6px 12px rgba(0,0,0,0.4));
      transform: transition scale 0.2s ease;
    ">
      <svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 34C18 34 31 22.8 31 14.5C31 7.3203 25.1797 1.5 18 1.5C10.8203 1.5 5 7.3203 5 14.5C5 22.8 18 34 18 34Z" fill="${color}" stroke="#ffffff" stroke-width="${isSelected ? '3' : '2'}"/>
        <circle cx="18" cy="14" r="6" fill="#0f172a"/>
      </svg>
      <div style="position: absolute; top: ${size * 0.28}px; width: 6px; height: 6px; background-color: ${color}; border-radius: 50%;"></div>
    </div>
  `;

  return L.divIcon({
    html: svgHtml,
    className: 'custom-leaflet-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size]
  });
}

export default function MemoryMarker({ memory }) {
  const {
    selectedMemory,
    setSelectedMemory,
    setEditingMemory,
    setIsAddNoteModalOpen,
    setDeleteConfirmTarget
  } = useTravel();

  const isSelected = selectedMemory && selectedMemory.id === memory.id;
  const customIcon = createCustomMarkerIcon(memory.category, isSelected);

  const handleEdit = (e) => {
    e.stopPropagation();
    setEditingMemory(memory);
    setIsAddNoteModalOpen(true);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setDeleteConfirmTarget({
      type: 'memory',
      id: memory.id,
      title: memory.title
    });
  };

  return (
    <Marker
      position={[memory.lat, memory.lng]}
      icon={customIcon}
      eventHandlers={{
        click: () => {
          setSelectedMemory(memory);
        }
      }}
    >
      <Popup className="travel-memory-popup">
        <div className="w-64 max-w-xs space-y-2 p-1 text-slate-100 font-sans">
          
          {/* Image Header if present */}
          {memory.imageUrl && (
            <div className="relative h-32 w-full rounded-lg overflow-hidden border border-slate-700/50">
              <img
                src={memory.imageUrl}
                alt={memory.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
              <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/80 text-cyan-300 backdrop-blur-md border border-cyan-500/30">
                {memory.category}
              </span>
            </div>
          )}

          {/* Title & Location */}
          <div className="space-y-0.5">
            <h4 className="font-bold text-sm text-slate-100 leading-tight">
              {memory.title}
            </h4>
            {memory.locationName && (
              <p className="flex items-center text-xs text-cyan-400 font-medium">
                <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
                <span className="truncate">{memory.locationName}</span>
              </p>
            )}
          </div>

          {/* Date & Rating Stars */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
            <span className="flex items-center">
              <Calendar className="w-3 h-3 mr-1 text-slate-500" />
              {memory.date}
            </span>
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < (memory.rating || 5)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
            {memory.description}
          </p>

          {/* Tags */}
          {memory.tags && memory.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {memory.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
            <button
              onClick={handleEdit}
              className="flex items-center space-x-1 text-xs text-cyan-400 hover:text-cyan-300 font-medium px-2 py-1 rounded hover:bg-slate-800"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center space-x-1 text-xs text-rose-400 hover:text-rose-300 font-medium px-2 py-1 rounded hover:bg-slate-800"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>

        </div>
      </Popup>
    </Marker>
  );
}
