import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-slate-950/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 group-hover:to-white transition-colors tracking-tight">
            CareerPilot AI
          </span>
        </Link>
        <div className="flex space-x-2 bg-slate-900/50 p-1.5 rounded-2xl border border-white/5">
          <Link 
            to="/" 
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${isActive('/') ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/setup" 
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${isActive('/setup') ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            New Interview
          </Link>
          <Link 
            to="/profile" 
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${isActive('/profile') ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            Readiness Profile
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
