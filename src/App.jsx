import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Ostar from './pages/Ostar';
import Somma from './pages/Somma';
import Michael from './pages/Michael';
import Zazi from './pages/Zazi';
import Parents from './pages/Parents';

function Shell({ children }) {
  const location = useLocation();
  const showShell = ['/ostar', '/somma', '/michael', '/zazi', '/parents'].includes(location.pathname);
  return (
    <div className="min-h-screen relative">
      {showShell && <div className="fixed left-0 top-0 bottom-0 w-64 bg-white/50 backdrop-blur-md border-r border-white/60 p-6 z-20">
        <h3 className="text-lg font-bold text-slate-800">Nav</h3>
        <ul className="space-y-3 text-sm">
          {['ostar', 'somma', 'michael', 'zazi', 'parents'].map((key) => (
            <li key={key}>
              <a href={`/${key}`} className={key === useLocation().pathname.slice(1) ? 'font-bold border-b-2 border-gold-500' : ''}>
                {key === 'ostar' ? 'Ostar' : key === 'somma' ? 'Somma' : key === 'michael' ? 'Michael' : key === 'zazi' ? 'Zazi' : 'Parents'}
              </a>
            </li>
          ))}
        </ul>
      </div>}
      <div className="pt-4 px-4 md:pl-8">{children}</div>
    </div>
  );
}

export default function App() {
  const { user, isReady } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <div className="min-h-screen relative">
              {showShell && <div className="fixed left-0 top-0 bottom-0 w-64 bg-white/50 backdrop-blur-md border-r border-white/60 p-6 z-20">
                <h3 className="text-lg font-bold text-slate-800">Nav</h3>
                <ul className="space-y-3 text-sm">
                  {['ostar', 'somma', 'michael', 'zazi', 'parents'].map((key) => (
                    <li key={key}>
                      <a href={`/${key}`} className={key === useLocation().pathname.slice(1) ? 'font-bold border-b-2 border-gold-500' : ''}>
                        {key === 'ostar' ? 'Ostar' : key === 'somma' ? 'Somma' : key === 'michael' ? 'Michael' : key === 'zazi' ? 'Zazi' : 'Parents'}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>}
              <div className="pt-4 px-4 md:pl-8">{children}</div>
            </div>
          }
        >
          <Route path="/ostar" element={<Ostar />} />
          <Route path="/somma" element={<Somma />} />
          <Route path="/michael" element={<Michael />} />
          <Route path="/zazi" element={<Zazi />} />
          <Route path="/parents" element={<Parents />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
