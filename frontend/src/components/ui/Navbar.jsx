import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Map, Compass, LogOut, User as UserIcon } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-dark text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
        <Compass className="w-6 h-6 text-blue-400" />
        CampusCompass
      </Link>
      
      <div className="flex items-center gap-6">
        <Link to="/map" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
          <Map className="w-5 h-5" />
          <span>Map</span>
        </Link>
        
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
              <UserIcon className="w-5 h-5" />
              <span>{user.name}</span>
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link>
            <Link to="/signup" className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-medium transition-colors">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
