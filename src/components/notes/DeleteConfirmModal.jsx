import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export default function DeleteConfirmModal() {
  const {
    deleteConfirmTarget,
    setDeleteConfirmTarget,
    deleteMemory,
    deleteRoute
  } = useTravel();

  if (!deleteConfirmTarget) return null;

  const { type, id, title } = deleteConfirmTarget;

  const handleConfirm = () => {
    if (type === 'memory') {
      deleteMemory(id);
    } else if (type === 'route') {
      deleteRoute(id);
    }
    setDeleteConfirmTarget(null);
  };

  return (
    <div className="fixed inset-0 z-[2500] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md glass-panel rounded-2xl border border-rose-500/30 p-5 space-y-4 shadow-2xl bg-slate-950/90">
        
        <div className="flex items-start space-x-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1 flex-1">
            <h3 className="text-base font-bold text-slate-100">
              Confirm Delete {type === 'memory' ? 'Memory Note' : 'Travel Route'}
            </h3>
            <p className="text-xs text-slate-300">
              Are you sure you want to delete <span className="font-semibold text-rose-300 font-mono">"{title}"</span>? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
          <button
            onClick={() => setDeleteConfirmTarget(null)}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-500 shadow-md shadow-rose-600/20 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Permanently</span>
          </button>
        </div>

      </div>
    </div>
  );
}
