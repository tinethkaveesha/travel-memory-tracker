import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import { parseKMLorKMZFile, parseKMLString } from '../../services/kmlParser';
import { Upload, X, FileCheck, AlertCircle, Compass, Sparkles, Navigation } from 'lucide-react';

export default function RouteUploaderModal() {
  const {
    isUploadRouteModalOpen,
    setIsUploadRouteModalOpen,
    addRoute,
    setActiveTab
  } = useTravel();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [parsedPreview, setParsedPreview] = useState(null);

  if (!isUploadRouteModalOpen) return null;

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setError(null);
    setParsedPreview(null);

    try {
      const parsedRoute = await parseKMLorKMZFile(file);
      setParsedPreview(parsedRoute);
    } catch (err) {
      console.error('Error parsing route file:', err);
      setError(err.message || 'Failed to parse KML/KMZ file. Please ensure it is a valid format.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmAdd = () => {
    if (parsedPreview) {
      addRoute(parsedPreview);
      setIsUploadRouteModalOpen(false);
      setParsedPreview(null);
      setActiveTab('map');
    }
  };

  const handleLoadSampleKml = (sampleType) => {
    let sampleKml = '';
    let name = '';

    if (sampleType === 'iceland') {
      name = 'Iceland Ring Road Trail';
      sampleKml = `<?xml version="1.0" encoding="UTF-8"?>
      <kml xmlns="http://www.opengis.net/kml/2.2">
        <Document>
          <name>Iceland Ring Road</name>
          <Placemark>
            <name>Iceland Ring Road Route</name>
            <LineString>
              <coordinates>
                -21.9426,64.1466,0 -19.0208,63.4194,0 -14.3948,65.2669,0 -18.1059,65.6835,0 -21.9426,64.1466,0
              </coordinates>
            </LineString>
          </Placemark>
        </Document>
      </kml>`;
    } else if (sampleType === 'swiss') {
      name = 'Swiss Alps Bernese Trail';
      sampleKml = `<?xml version="1.0" encoding="UTF-8"?>
      <kml xmlns="http://www.opengis.net/kml/2.2">
        <Document>
          <name>Swiss Alps Bernese Trail</name>
          <Placemark>
            <name>Bernese Oberland Alpine Pass</name>
            <LineString>
              <coordinates>
                7.4474,46.9480,0 7.8632,46.6863,0 8.0142,46.6242,0 8.3093,46.5475,0
              </coordinates>
            </LineString>
          </Placemark>
        </Document>
      </kml>`;
    }

    try {
      const parsed = parseKMLString(sampleKml, name);
      setParsedPreview(parsed);
    } catch (err) {
      setError('Failed to load sample KML.');
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl border border-slate-700/80 shadow-2xl p-6 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Upload className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-100">
              Upload KML / KMZ Route
            </h2>
          </div>
          <button
            onClick={() => {
              setIsUploadRouteModalOpen(false);
              setParsedPreview(null);
              setError(null);
            }}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dropzone & File Input */}
        <div className="space-y-4">
          <div className="relative border-2 border-dashed border-slate-700 hover:border-cyan-500/80 rounded-2xl p-6 text-center bg-slate-900/50 transition-colors group cursor-pointer">
            <input
              type="file"
              accept=".kml,.kmz"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Compass className="w-10 h-10 text-cyan-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-semibold text-slate-200">
              Drag & Drop your KML or KMZ route file here
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Supports Google Earth (.kml, .kmz) & GPS route files
            </p>
            <span className="mt-3 inline-block px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
              Browse Computer
            </span>
          </div>

          {/* Quick Presets for sample KML testing */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400">Or quickly import a sample preset:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleLoadSampleKml('iceland')}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-500/40"
              >
                + Iceland Ring Road
              </button>
              <button
                type="button"
                onClick={() => handleLoadSampleKml('swiss')}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-slate-800 hover:border-emerald-500/40"
              >
                + Swiss Alps Pass
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-xs text-rose-200 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Parsed Preview */}
          {parsedPreview && (
            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-emerald-300 font-bold text-sm">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Ready to Import: {parsedPreview.name}</span>
              </div>
              <p className="text-slate-300">{parsedPreview.description}</p>
              <div className="flex items-center space-x-4 text-cyan-300 pt-1 font-mono">
                <span>Distance: {parsedPreview.distanceKm} km</span>
                <span>Points: {parsedPreview.coordinates.length}</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
          <button
            onClick={() => {
              setIsUploadRouteModalOpen(false);
              setParsedPreview(null);
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            disabled={!parsedPreview || loading}
            onClick={handleConfirmAdd}
            className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
              parsedPreview
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 cursor-pointer'
                : 'bg-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            Add Route to Map
          </button>
        </div>

      </div>
    </div>
  );
}
