import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { exportTravelData } from '../../services/storageService';
import {
  Compass,
  Map,
  Clock,
  Grid,
  Image as ImageIcon,
  BarChart3,
  Plus,
  Upload,
  Sun,
  Moon,
  Download,
  Navigation,
  Database,
  Menu,
  X
} from 'lucide-react';

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    routes,
    memories,
    isGpsActive,
    setIsGpsActive,
    isCloudConnected,
    cloudProvider,
    setIsAddNoteModalOpen,
    setIsUploadRouteModalOpen,
    setEditingMemory,
    setPickedLocation
  } = useTravel();

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'map', label: 'Map View', icon: Map },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'notes', label: 'Notes Grid', icon: Grid },
    { id: 'gallery', label: 'Photos', icon: ImageIcon },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  const handleOpenAddModal = () => {
    setEditingMemory(null);
    setPickedLocation(null);
    setIsAddNoteModalOpen(true);
  };

  const handleExport = () => {
    exportTravelData(routes, memories);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('map')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-emerald-400 p-0.5 shadow-md shadow-cyan-500/20 group transition-transform duration-300 hover:scale-105">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Compass className="w-6 h-6 text-cyan-400 animate-spin-slow group-hover:rotate-45 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Travel<span className="text-cyan-400">Memory</span>
              </span>
              <span className="hidden sm:inline-flex ml-2 items-center space-x-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                <Database className="w-3 h-3 text-emerald-400" />
                <span>{cloudProvider}</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Action Buttons */}
          <div className="hidden lg:flex items-center space-x-2">
            
            {/* GPS Live Tracking Toggle */}
            <button
              onClick={() => setIsGpsActive(!isGpsActive)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                isGpsActive
                  ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60 shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
              title={isGpsActive ? 'Disable GPS position tracking' : 'Enable real-time GPS tracking'}
            >
              <Navigation className={`w-4 h-4 ${isGpsActive ? 'text-cyan-400 animate-pulse' : ''}`} />
              <span>{isGpsActive ? 'GPS Live' : 'Enable GPS'}</span>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
              className="p-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-800/70 border border-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Export Backup */}
            <button
              onClick={handleExport}
              title="Export Travel Journal Backup (JSON)"
              className="p-2 rounded-xl text-slate-300 hover:text-cyan-400 hover:bg-slate-800/70 border border-slate-800 transition-colors"
            >
              <Download className="w-5 h-5" />
            </button>

            {/* Upload KML/KMZ Route */}
            <button
              onClick={() => setIsUploadRouteModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800/80 text-emerald-300 hover:bg-slate-700/80 border border-emerald-500/30 transition-all"
            >
              <Upload className="w-4 h-4 text-emerald-400" />
              <span>Import Route</span>
            </button>

            {/* Add Memory FAB Button */}
            <button
              onClick={handleOpenAddModal}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Memory</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsGpsActive(!isGpsActive)}
              className={`p-2 rounded-xl border ${
                isGpsActive ? 'bg-cyan-950 text-cyan-400 border-cyan-500' : 'bg-slate-900 text-slate-400'
              }`}
            >
              <Navigation className="w-5 h-5" />
            </button>
            <button
              onClick={handleOpenAddModal}
              className="p-2 rounded-xl bg-cyan-500 text-white shadow-md"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 p-2.5 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-cyan-500 text-white font-semibold'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-around pt-3 border-t border-slate-800">
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-1 text-xs text-slate-300 p-2"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
              <span>Mode</span>
            </button>
            <button
              onClick={() => {
                setIsUploadRouteModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-1 text-xs text-emerald-400 p-2"
            >
              <Upload className="w-4 h-4" />
              <span>Import Route</span>
            </button>
            <button
              onClick={handleExport}
              className="flex items-center space-x-1 text-xs text-cyan-400 p-2"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
