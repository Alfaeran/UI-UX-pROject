import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PasangIklanPage } from './pages/PasangIklanPage';
import { KehilanganPage } from './pages/KehilanganPage';
import { PenemuanPage } from './pages/PenemuanPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Login page without header */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* All other pages with header */}
          <Route
            path="/*"
            element={
              <>
                <Header />
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/pasang-iklan" element={<PasangIklanPage />} />
                  <Route path="/kehilangan" element={<KehilanganPage />} />
                  <Route path="/ditemukan" element={<PenemuanPage />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}