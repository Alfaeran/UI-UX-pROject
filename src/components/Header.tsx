import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-[#0080C8] shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Logo + Brand + Navigation */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <div className="text-[#0080C8]">ITS</div>
              </div>
              <button
                onClick={() => navigate('/')}
                className="text-white text-xl hover:opacity-90 transition-opacity"
              >
                BarangTemu
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => navigate('/')}
                className={`px-4 py-2 border-2 rounded-lg transition-all ${
                  location.pathname === '/'
                    ? 'border-white bg-white text-[#0080C8]'
                    : 'border-white text-white hover:bg-white hover:text-[#0080C8]'
                }`}
              >
                Beranda
              </button>
            </nav>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/kehilangan')}
              className={`hidden sm:block px-4 py-2 border-2 rounded-lg transition-all ${
                location.pathname === '/kehilangan'
                  ? 'border-red-500 bg-red-500 text-white'
                  : 'border-white text-white hover:bg-white hover:text-[#0080C8]'
              }`}
            >
              Kehilangan
            </button>
            <button
              onClick={() => navigate('/ditemukan')}
              className={`hidden sm:block px-4 py-2 border-2 rounded-lg transition-all ${
                location.pathname === '/ditemukan'
                  ? 'border-green-500 bg-green-500 text-white'
                  : 'border-white text-white hover:bg-white hover:text-[#0080C8]'
              }`}
            >
              Ditemukan
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C4A037] transition-colors shadow-md"
            >
              Masuk / Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}