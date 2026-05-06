import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Map, Heart, Bell, Settings, Plus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const [favRes, alertsRes] = await Promise.all([
          api.get('/favorites'),
          api.get('/alerts')
        ]);
        setFavorites(favRes.data);
        setAlerts(alertsRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      }
    };

    fetchDashboardData();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="text-slate-400 mt-1">Role: <span className="text-blue-400">{user.role}</span></p>
        </div>
        {user.role === 'Admin' && (
          <Link to="/admin" className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-white font-medium transition-colors flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Admin Panel
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link to="/map" className="flex flex-col items-center justify-center p-6 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700">
                <Map className="w-8 h-8 text-blue-400 mb-2" />
                <span className="font-medium">Open Map</span>
              </Link>
              <div className="flex flex-col items-center justify-center p-6 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700 cursor-pointer">
                <Heart className="w-8 h-8 text-rose-400 mb-2" />
                <span className="font-medium">My Favorites</span>
              </div>
            </div>
          </div>

          {/* Saved Locations */}
          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-400" />
              Saved Locations
            </h2>
            {favorites.length === 0 ? (
              <p className="text-slate-400 italic">No favorite locations saved yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {favorites.map(loc => (
                  <div key={loc._id} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">{loc.name}</h3>
                      <p className="text-sm text-slate-400">{loc.category}</p>
                    </div>
                    <Link to="/map" className="text-blue-400 hover:text-blue-300">View</Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Alerts Sidebar */}
        <div className="space-y-6">
          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              Campus Alerts
            </h2>
            {alerts.length === 0 ? (
              <p className="text-slate-400 italic">No active alerts.</p>
            ) : (
              <div className="space-y-4">
                {alerts.map(alert => (
                  <div key={alert._id} className="p-4 bg-slate-800/50 rounded-xl border border-l-4 border-l-amber-500 border-slate-700">
                    <h3 className="font-medium text-amber-400">{alert.title}</h3>
                    <p className="text-sm text-slate-300 mt-1">{alert.message}</p>
                    <span className="text-xs text-slate-500 mt-2 block">{new Date(alert.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
