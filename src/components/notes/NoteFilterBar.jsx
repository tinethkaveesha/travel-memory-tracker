import React from 'react';
import { CATEGORIES } from '../../services/sampleData';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

export default function NoteFilterBar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder
}) {
  const categoryNames = ['All', ...CATEGORIES.map(c => c.name)];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-2">
      
      {/* Search Input Box */}
      <div className="relative w-full md:w-72">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search memories, locations, tags..."
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 text-xs text-slate-100 placeholder-slate-500 border border-slate-800 focus:border-cyan-500 focus:outline-none transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
          >
            ×
          </button>
        )}
      </div>

      {/* Categories Filter Pills */}
      <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
        {categoryNames.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-cyan-500 text-white shadow-sm'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Sort Toggle */}
      <div className="flex items-center space-x-2 self-end md:self-auto">
        <button
          onClick={() => setSortOrder(prev => (prev === 'newest' ? 'oldest' : 'newest'))}
          className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900/80 text-slate-300 border border-slate-800 hover:bg-slate-800 transition-colors"
        >
          <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
          <span>{sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
        </button>
      </div>

    </div>
  );
}
