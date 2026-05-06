import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Plus, Trash2, MapPin, Bell } from 'lucide-react';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Form states
  const [locName, setLocName] = useState('');
  const [locDesc, setLocDesc] = useState('');
  const [locCategory, setLocCategory] = useState('Academic Block');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('General');

  useEffect(() => {
    if (!user || user.role !== 'Admin') {
      navigate('/dashboard');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [locRes, alertRes] = await Promise.all([
        api.get('/locations'),
        api.get('/alerts')
      ]);
      setLocations(locRes.data);
      setAlerts(alertRes.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const handleAddLocation = async (e) => {
    e.preventDefault();
    try {
      await api.post('/locations', {
        name: locName,
        description: locDesc,
        category: locCategory,
        coordinates: { lat: parseFloat(lat), lng: parseFloat(lng) }
      });
      setLocName(''); setLocDesc(''); setLat(''); setLng('');
      fetchData();
    } catch (error) {
      console.error("Error adding location", error);
    }
  };

  const handleDeleteLocation = async (id) => {
    try {
      await api.delete(`/locations/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting location", error);
    }
  };

  const handleAddAlert = async (e) => {
    e.preventDefault();
    try {
      await api.post('/alerts', {
        title: alertTitle,
        message: alertMessage,
        type: alertType
      });
      setAlertTitle(''); setAlertMessage('');
      fetchData();
    } catch (error) {
      console.error("Error adding alert", error);
    }
  };

  const handleDeleteAlert = async (id) => {
    try {
      await api.delete(`/alerts/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting alert", error);
    }
  };

  if (!user || user.role !== 'Admin') return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Control Panel</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Locations Management */}
        <div className="space-y-6">
          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              Add New Location
            </h2>
            <form onSubmit={handleAddLocation} className="space-y-4">
              <input type="text" placeholder="Location Name" required value={locName} onChange={e => setLocName(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" />
              <textarea placeholder="Description" required value={locDesc} onChange={e => setLocDesc(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" rows="3"></textarea>
              <select value={locCategory} onChange={e => setLocCategory(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3">
                {['Academic Block', 'Hostel', 'Library', 'Cafeteria', 'Laboratory', 'Sports Complex', 'Parking', 'Medical', 'Administration', 'Gate'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" step="any" placeholder="Latitude" required value={lat} onChange={e => setLat(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" />
                <input type="number" step="any" placeholder="Longitude" required value={lng} onChange={e => setLng(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" />
              </div>
              <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" /> Add Location
              </button>
            </form>
          </div>

          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Existing Locations</h2>
            <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
              {locations.map(loc => (
                <div key={loc._id} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div>
                    <p className="font-medium">{loc.name}</p>
                    <p className="text-xs text-slate-400">{loc.category}</p>
                  </div>
                  <button onClick={() => handleDeleteLocation(loc._id)} className="text-red-400 hover:text-red-300 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts Management */}
        <div className="space-y-6">
          <div className="glass-dark p-6 rounded-2xl border-t-4 border-t-amber-500">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              Broadcast Alert
            </h2>
            <form onSubmit={handleAddAlert} className="space-y-4">
              <input type="text" placeholder="Alert Title" required value={alertTitle} onChange={e => setAlertTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" />
              <textarea placeholder="Alert Message" required value={alertMessage} onChange={e => setAlertMessage(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3" rows="3"></textarea>
              <select value={alertType} onChange={e => setAlertType(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3">
                <option value="General">General</option>
                <option value="Emergency">Emergency</option>
                <option value="Event">Event</option>
                <option value="Maintenance">Maintenance</option>
              </select>
              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <Bell className="w-5 h-5" /> Broadcast Now
              </button>
            </form>
          </div>

          <div className="glass-dark p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Active Alerts</h2>
            <div className="space-y-3">
              {alerts.map(alert => (
                <div key={alert._id} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div>
                    <p className="font-medium text-amber-400">{alert.title}</p>
                    <p className="text-xs text-slate-400">{alert.type}</p>
                  </div>
                  <button onClick={() => handleDeleteAlert(alert._id)} className="text-red-400 hover:text-red-300 p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
