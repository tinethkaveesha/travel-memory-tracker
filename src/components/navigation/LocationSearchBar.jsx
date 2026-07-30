import React, { useState, useEffect, useRef } from 'react';
import { useTravel } from '../../context/TravelContext';
import { searchLocations } from '../../services/geocodingService';
import { Search, MapPin, Navigation, Plus, X, Loader2 } from 'lucide-react';

export default function LocationSearchBar() {
  const {
    focusOnLocation,
    setSearchPin,
    startNavigationTo,
    setPickedLocation,
    setIsAddNoteModalOpen,
    setEditingMemory
  } = useTravel();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Debounced autocomplete search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      const res = await searchLocations(query);
      setResults(res);
      setLoading(false);
      setIsOpen(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLocation = (loc) => {
    setQuery(loc.displayName.split(',')[0]);
    setIsOpen(false);
    setSearchPin(loc);
    focusOnLocation(loc.lat, loc.lng, 13);
  };

  return (
    <div ref={dropdownRef} className="relative w-full max-w-md">
      
      {/* Search Input Box */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400" />
        <input
          id="main-location-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (results.length > 0) setIsOpen(true); }}
          placeholder="Search city, landmark, or address..."
          className="w-full pl-9 pr-9 py-2 rounded-xl bg-slate-900/90 text-xs text-slate-100 placeholder-slate-400 border border-slate-700/80 focus:border-cyan-500 focus:outline-none shadow-lg backdrop-blur-md transition-colors"
        />
        
        {loading ? (
          <Loader2 className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-cyan-400 animate-spin" />
        ) : query ? (
          <button
            onClick={() => {
              setQuery('');
              setResults([]);
              setSearchPin(null);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : null}
      </div>

      {/* Autocomplete Dropdown List */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 z-[3000] glass-panel rounded-2xl border border-slate-700 shadow-2xl overflow-hidden py-1 max-h-64 overflow-y-auto">
          {results.map((loc) => (
            <div
              key={loc.id}
              onClick={() => handleSelectLocation(loc)}
              className="px-3 py-2.5 hover:bg-slate-800/80 cursor-pointer flex items-start space-x-2.5 transition-colors border-b border-slate-800/40 last:border-0"
            >
              <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-100 truncate">
                  {loc.displayName.split(',')[0]}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {loc.displayName}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
