import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, Navigation } from 'lucide-react';

const Home = () => {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] -z-10" />

      <div className="text-center space-y-8 max-w-3xl px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Navigate Campus with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Absolute Clarity
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300">
          Campus Compass is your smart assistant for exploring the university, finding the shortest routes, and staying updated with real-time alerts.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link to="/map" className="px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-xl text-white font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Explore Map
          </Link>
          <Link to="/signup" className="px-8 py-4 glass-dark hover:bg-slate-800/50 rounded-xl font-semibold transition-all flex items-center gap-2">
            <Navigation className="w-5 h-5" />
            Get Started
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-6xl px-6 w-full">
        <div className="glass-dark p-6 rounded-2xl">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
            <Search className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
          <p className="text-slate-400">Instantly find hostels, labs, libraries, and administrative blocks.</p>
        </div>
        <div className="glass-dark p-6 rounded-2xl">
          <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
            <Navigation className="w-6 h-6 text-emerald-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Shortest Routes</h3>
          <p className="text-slate-400">Visualize the best path from your current location to your destination.</p>
        </div>
        <div className="glass-dark p-6 rounded-2xl">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
            <MapPin className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Live Updates</h3>
          <p className="text-slate-400">Get real-time announcements, event alerts, and maintenance notices.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
