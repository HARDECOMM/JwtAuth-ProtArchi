import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Wheat, LogIn, UserPlus, LogOut, LayoutDashboard } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="border-b border-black/5 bg-white/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/login" className="flex items-center gap-2">
          <Wheat className="text-emerald-700 w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">GrainTrust AI</span>
        </Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link 
                to={user.role === 'farmer' ? '/farmer-dashboard' : '/mill-dashboard'}
                className="text-sm font-medium text-black/60 hover:text-black transition-colors flex items-center gap-1"
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <div className="h-4 w-px bg-black/10" />
              <span className="text-sm font-medium text-black/40">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium hover:text-emerald-700 transition-colors flex items-center gap-1">
                <LogIn className="w-4 h-4" /> Login
              </Link>
              <Link to="/register" className="bg-emerald-700 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-800 transition-colors flex items-center gap-1">
                <UserPlus className="w-4 h-4" /> Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
