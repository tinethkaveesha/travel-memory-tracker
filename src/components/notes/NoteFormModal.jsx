import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useTravel } from '../../context/TravelContext';
import { CATEGORIES } from '../../services/sampleData';
import {
  X,
  MapPin,
  Calendar,
  Star,
  Image as ImageIcon,
  Tag,
  Route as RouteIcon,
  Sparkles,
  Upload,
  Check
} from 'lucide-react';

export default function NoteFormModal() {
  const {
    isAddNoteModalOpen,
    setIsAddNoteModalOpen,
    editingMemory,
    setEditingMemory,
    addMemory,
    updateMemory,
    routes,
    setIsLocationPickerActive,
    pickedLocation,
    setPickedLocation,
    setActiveTab
  } = useTravel();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().slice(0, 10),
    locationName: '',
    lat: 37.7749,
    lng: -122.4194,
    category: 'Sightseeing',
    rating: 5,
    routeId: '',
    imageUrl: '',
    tags: ''
  });

  const [imageTab, setImageTab] = useState('url'); // 'url' | 'file'

  // Pre-fill form if editing or if location picked from map
  useEffect(() => {
    if (editingMemory) {
      setFormData({
        title: editingMemory.title || '',
        description: editingMemory.description || '',
        date: editingMemory.date || new Date().toISOString().slice(0, 10),
        locationName: editingMemory.locationName || '',
        lat: editingMemory.lat || 37.7749,
        lng: editingMemory.lng || -122.4194,
        category: editingMemory.category || 'Sightseeing',
        rating: editingMemory.rating || 5,
        routeId: editingMemory.routeId || '',
        imageUrl: editingMemory.imageUrl || '',
        tags: editingMemory.tags ? editingMemory.tags.join(', ') : ''
      });
    } else if (pickedLocation) {
      setFormData(prev => ({
        ...prev,
        lat: parseFloat(pickedLocation.lat.toFixed(4)),
        lng: parseFloat(pickedLocation.lng.toFixed(4))
      }));
    }
  }, [editingMemory, pickedLocation]);

  if (!isAddNoteModalOpen) return null;

  const handlePickOnMap = () => {
    setIsAddNoteModalOpen(false);
    setIsLocationPickerActive(true);
    setActiveTab('map');
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const tagArray = formData.tags
      ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    const memoryPayload = {
      title: formData.title,
      description: formData.description,
      date: formData.date,
      locationName: formData.locationName,
      lat: parseFloat(formData.lat),
      lng: parseFloat(formData.lng),
      category: formData.category,
      rating: parseInt(formData.rating, 10),
      routeId: formData.routeId || null,
      imageUrl: formData.imageUrl,
      tags: tagArray
    };

    if (editingMemory) {
      updateMemory(editingMemory.id, memoryPayload);
    } else {
      addMemory(memoryPayload);
      // Trigger canvas confetti celebration on adding new memory!
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Fallback if confetti library loading delayed
      }
    }

    setIsAddNoteModalOpen(false);
    setEditingMemory(null);
    setPickedLocation(null);
  };

  const PRESET_IMAGES = [
    { label: 'Mountain Trail', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80' },
    { label: 'Tropical Beach', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
    { label: 'Historic Shrine', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80' },
    { label: 'Street Dining', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80' }
  ];

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 space-y-5 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-slate-100">
              {editingMemory ? 'Edit Travel Memory Note' : 'Log New Travel Memory'}
            </h2>
          </div>
          <button
            onClick={() => {
              setIsAddNoteModalOpen(false);
              setEditingMemory(null);
            }}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Title & Date */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 space-y-1">
              <label className="font-semibold text-slate-300">Memory Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Sunset at Bixby Creek Bridge"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Date *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Location & Pick on Map Button */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-slate-300">Location Name</label>
              <button
                type="button"
                onClick={handlePickOnMap}
                className="flex items-center space-x-1 text-cyan-400 hover:underline font-semibold"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Pin on Map</span>
              </button>
            </div>
            <input
              type="text"
              value={formData.locationName}
              onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
              placeholder="e.g. Big Sur, California"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Lat / Lng inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-slate-400">Latitude</label>
              <input
                type="number"
                step="any"
                required
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400">Longitude</label>
              <input
                type="number"
                step="any"
                required
                value={formData.lng}
                onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-300">Description & Travel Notes</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Write your story, memories, tips, or experiences here..."
              className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Category & Rating */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.name} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Rating (1 to 5 Stars)</label>
              <div className="flex items-center space-x-1 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= formData.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Linked Route */}
          {routes.length > 0 && (
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Link to Travel Route (Optional)</label>
              <select
                value={formData.routeId}
                onChange={(e) => setFormData({ ...formData, routeId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
              >
                <option value="">None (Independent Location)</option>
                {routes.map(r => (
                  <option key={r.id} value={r.id}>{r.name} ({r.distanceKm} km)</option>
                ))}
              </select>
            </div>
          )}

          {/* Image Selection */}
          <div className="space-y-2">
            <label className="font-semibold text-slate-300">Photo / Image</label>
            <div className="flex items-center space-x-3 text-[11px] mb-1">
              <button
                type="button"
                onClick={() => setImageTab('url')}
                className={`font-semibold ${imageTab === 'url' ? 'text-cyan-400 underline' : 'text-slate-400'}`}
              >
                Image URL / Preset
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setImageTab('file')}
                className={`font-semibold ${imageTab === 'file' ? 'text-cyan-400 underline' : 'text-slate-400'}`}
              >
                Upload File
              </button>
            </div>

            {imageTab === 'url' ? (
              <div className="space-y-2">
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
                />
                
                {/* Presets */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {PRESET_IMAGES.map((preset, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setFormData({ ...formData, imageUrl: preset.url })}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"
                    >
                      Preset: {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileUpload}
                className="w-full px-3 py-1.5 rounded-xl bg-slate-900 text-slate-300 border border-slate-800 focus:outline-none file:mr-3 file:py-1 file:px-2 file:rounded-lg file:border-0 file:text-xs file:bg-slate-800 file:text-cyan-400"
              />
            )}
          </div>

          {/* Tags */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-300">Tags (comma separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g. Sunset, Beach, Coastal, Photography"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 text-slate-100 border border-slate-800 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                setIsAddNoteModalOpen(false);
                setEditingMemory(null);
              }}
              className="px-4 py-2 rounded-xl font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              {editingMemory ? 'Save Changes' : 'Save Memory Note'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
