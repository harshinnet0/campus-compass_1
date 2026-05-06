import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, MapPin, Navigation2, Info } from 'lucide-react';

const MapPage = () => {
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    fetchLocations();
  }, [search, categoryFilter]);

  const fetchLocations = async () => {
    try {
      const { data } = await api.get('/locations', {
        params: { search, category: categoryFilter }
      });
      setLocations(data);
    } catch (error) {
      console.error("Error fetching locations", error);
    }
  };

  const categories = ['All', 'Academic Block', 'Hostel', 'Library', 'Cafeteria', 'Laboratory', 'Sports Complex', 'Parking', 'Medical', 'Administration', 'Gate'];
  
  const [isNavigating, setIsNavigating] = useState(false);
  const currentLocation = { lat: 85, lng: 15 }; // Fixed starting point for simulation

  // Enhanced Map Background (Fake Campus Layout)
  const mapStyle = {
    position: 'relative',
    width: '100%',
    height: '600px',
    backgroundColor: '#1e293b', // Base slate color
    backgroundImage: `
      radial-gradient(circle at 30% 30%, #064e3b 0%, transparent 20%), /* Green area */
      radial-gradient(circle at 70% 60%, #064e3b 0%, transparent 25%), /* Green area */
      radial-gradient(circle at 50% 80%, #1e3a8a 0%, transparent 15%), /* Water body */
      linear-gradient(45deg, transparent 40%, #334155 40%, #334155 45%, transparent 45%), /* Diagonal Road */
      linear-gradient(-45deg, transparent 40%, #334155 40%, #334155 45%, transparent 45%), /* Diagonal Road 2 */
      linear-gradient(90deg, transparent 70%, #334155 70%, #334155 75%, transparent 75%) /* Vertical Road */
    `,
    borderRadius: '1rem',
    overflow: 'hidden',
    border: '2px solid #334155',
    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
  };

  // Convert lat/lng to percentage for mock map display
  // Let's assume campus bounds: lat: 0 to 100, lng: 0 to 100
  const getMarkerPosition = (lat, lng) => {
    return {
      top: `${100 - lat}%`, // Simple normalization
      left: `${lng}%`
    };
  };

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Hostel': return 'bg-blue-500';
      case 'Library': return 'bg-purple-500';
      case 'Academic Block': return 'bg-emerald-500';
      case 'Medical': return 'bg-red-500';
      case 'Cafeteria': return 'bg-orange-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 h-[calc(100vh-80px)] flex flex-col">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* Search & Filter */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search campus locations..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-blue-500"
          />
        </div>
        <select 
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value === 'All' ? '' : e.target.value)}
          className="bg-slate-800/80 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Interactive Map Area */}
        <div className="flex-[3] relative rounded-2xl shadow-xl shadow-black/20" style={mapStyle}>
          
          {/* Simulated Route SVG */}
          {isNavigating && selectedLocation && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
              <line 
                x1={`${currentLocation.lng}%`} 
                y1={`${100 - currentLocation.lat}%`} 
                x2={`${selectedLocation.coordinates.lng}%`} 
                y2={`${100 - selectedLocation.coordinates.lat}%`} 
                stroke="#3b82f6" 
                strokeWidth="4" 
                strokeDasharray="10, 10" 
                className="animate-pulse"
              />
            </svg>
          )}

          {/* Current Location Marker */}
          <div 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10"
            style={getMarkerPosition(currentLocation.lat, currentLocation.lng)}
          >
            <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.8)]">
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></div>
            </div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white text-blue-900 text-xs font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap">
              You Are Here
            </div>
          </div>

          {locations.map(loc => (
            <div 
              key={loc._id} 
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={getMarkerPosition(loc.coordinates.lat, loc.coordinates.lng)}
              onClick={() => setSelectedLocation(loc)}
            >
              <div className={`w-4 h-4 rounded-full ${getCategoryColor(loc.category)} shadow-[0_0_15px_rgba(0,0,0,0.5)] ring-2 ring-white/20 transition-transform transform group-hover:scale-150`}></div>
              {/* Tooltip */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-10 pointer-events-none">
                {loc.name}
              </div>
            </div>
          ))}

          {/* Map Overlay info */}
          <div className="absolute bottom-4 left-4 glass-dark p-3 rounded-lg flex flex-wrap gap-4 text-sm z-10">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Hostel</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Academic</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded-full"></div> Library</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-500 rounded-full"></div> Cafeteria</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded-full"></div> Medical</div>
          </div>
        </div>

        {/* Location Details Sidebar */}
        <div className="w-full lg:w-80 shrink-0 glass-dark rounded-2xl p-5 overflow-y-auto h-fit max-h-[100%] shadow-lg">
          {selectedLocation ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold">{selectedLocation.name}</h2>
                <span className="inline-block mt-1 px-2 py-1 bg-slate-800 rounded-full text-[10px] uppercase tracking-wider font-semibold text-blue-400 border border-slate-700">
                  {selectedLocation.category}
                </span>
              </div>
              
              <p className="text-slate-300 text-sm leading-relaxed">{selectedLocation.description}</p>
              
              <div className="space-y-2 pt-3 border-t border-slate-700">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="p-1.5 bg-slate-800 rounded-lg"><MapPin className="w-4 h-4 text-emerald-400" /></div>
                  <span className="text-sm">Lat: {selectedLocation.coordinates.lat}, Lng: {selectedLocation.coordinates.lng}</span>
                </div>
                {selectedLocation.openingHours && (
                  <div className="flex items-center gap-3 text-slate-300">
                    <div className="p-1.5 bg-slate-800 rounded-lg"><Info className="w-4 h-4 text-blue-400" /></div>
                    <span className="text-sm">{selectedLocation.openingHours}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex gap-2">
                <button 
                  onClick={() => setIsNavigating(true)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Navigation2 className="w-4 h-4" /> {isNavigating ? 'Navigating...' : 'Navigate Here'}
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center">
              <MapPin className="w-12 h-12 mb-4 opacity-50" />
              <p>Select a location on the map<br/>to view details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapPage;
