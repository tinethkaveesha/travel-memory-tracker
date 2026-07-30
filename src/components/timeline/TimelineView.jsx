import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import TimelineCard from './TimelineCard';
import NoteFilterBar from '../notes/NoteFilterBar';
import { Clock, Plus, Compass } from 'lucide-react';

export default function TimelineView() {
  const { memories, selectedRouteId, setIsAddNoteModalOpen, setEditingMemory, setPickedLocation } = useTravel();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'

  // Filter memories
  const filteredMemories = memories
    .filter(mem => {
      if (selectedRouteId && mem.routeId !== selectedRouteId) return false;
      if (selectedCategory !== 'All' && mem.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = mem.title?.toLowerCase().includes(q);
        const matchDesc = mem.description?.toLowerCase().includes(q);
        const matchLoc = mem.locationName?.toLowerCase().includes(q);
        const matchTag = mem.tags?.some(t => t.toLowerCase().includes(q));
        return matchTitle || matchDesc || matchLoc || matchTag;
      }
      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date || '1970-01-01');
      const dateB = new Date(b.date || '1970-01-01');
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const handleCreateNew = () => {
    setEditingMemory(null);
    setPickedLocation(null);
    setIsAddNoteModalOpen(true);
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Header & Filter Bar */}
      <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-2">
            <Clock className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-extrabold text-slate-100">
              Trip Timeline & Notes
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-semibold">
              {filteredMemories.length} {filteredMemories.length === 1 ? 'Memory' : 'Memories'}
            </span>
          </div>

          <button
            onClick={handleCreateNew}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-white shadow-md hover:bg-cyan-400 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Memory</span>
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <NoteFilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
      </div>

      {/* Timeline List */}
      <div className="relative pt-2">
        {filteredMemories.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-800 glass-panel">
            <Compass className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
            <h3 className="text-base font-bold text-slate-300">No memories found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try adjusting your search query or filters, or add a new travel note to start your timeline log.
            </p>
            <button
              onClick={handleCreateNew}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-cyan-400 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              Add Memory Note
            </button>
          </div>
        ) : (
          filteredMemories.map((memory, index) => (
            <TimelineCard
              key={memory.id}
              memory={memory}
              isLast={index === filteredMemories.length - 1}
            />
          ))
        )}
      </div>

    </div>
  );
}
