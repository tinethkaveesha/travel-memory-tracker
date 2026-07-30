import React from 'react';
import { TravelProvider, useTravel } from './context/TravelContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import MapContainerView from './components/map/MapContainer';
import TimelineView from './components/timeline/TimelineView';
import PhotoGallery from './components/notes/PhotoGallery';
import TripStats from './components/analytics/TripStats';
import NoteFormModal from './components/notes/NoteFormModal';
import RouteUploaderModal from './components/routes/RouteUploaderModal';
import DeleteConfirmModal from './components/notes/DeleteConfirmModal';
import { Plus, Map, Clock, Grid, Image as ImageIcon, BarChart3 } from 'lucide-react';

function MainAppContent() {
  const {
    activeTab,
    setIsAddNoteModalOpen,
    setEditingMemory,
    setPickedLocation
  } = useTravel();

  const handleOpenAdd = () => {
    setEditingMemory(null);
    setPickedLocation(null);
    setIsAddNoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Navbar */}
      <Navbar />

      {/* Main Layout Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar (Routes & Filters) - Shown on all view tabs or collapsible */}
        <Sidebar />

        {/* View Content Area */}
        <section className="flex-1 flex flex-col min-w-0 min-h-[500px]">
          {activeTab === 'map' && <MapContainerView />}
          {activeTab === 'timeline' && <TimelineView />}
          {activeTab === 'notes' && <TimelineView />}
          {activeTab === 'gallery' && <PhotoGallery />}
          {activeTab === 'analytics' && <TripStats />}
        </section>

      </main>

      {/* Modals & Dialogs */}
      <NoteFormModal />
      <RouteUploaderModal />
      <DeleteConfirmModal />

      {/* Floating Action Button (FAB) */}
      <button
        onClick={handleOpenAdd}
        title="Add New Travel Memory Note"
        className="fixed bottom-6 right-6 z-30 p-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-white shadow-2xl shadow-cyan-500/40 hover:scale-110 active:scale-95 transition-all group"
      >
        <Plus className="w-6 h-6 stroke-[3] group-hover:rotate-90 transition-transform" />
      </button>

    </div>
  );
}

export default function App() {
  return (
    <TravelProvider>
      <MainAppContent />
    </TravelProvider>
  );
}
