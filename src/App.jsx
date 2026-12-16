import { BrowserRouter, Routes, Route, Navigate, Outlet, NavLink } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Ostar from './pages/Ostar';
import Somma from './pages/Somma';
import Michael from './pages/Michael';
import Zazi from './pages/Zazi';
import Parents from './pages/Parents';
import Twin from './pages/Twin';

const NAV_ITEMS = [
  { to: '/ostar', label: 'Ostar' },
  { to: '/somma', label: 'Somma' },
  { to: '/michael', label: 'Michael' },
  { to: '/zazi', label: 'Zazi' },
  { to: '/krack', label: 'Krack' },
  { to: '/krayz', label: 'Krayz' },
  { to: '/parents', label: 'Parents' },
];

function Shell() {
  return (
    <div className="min-h-screen md:flex">
      <nav className="md:fixed md:inset-y-0 md:left-0 md:w-60 z-20 bg-white/50 backdrop-blur-md md:border-r border-white/60 p-4 md:p-6">
        <h3 className="hidden md:block text-lg font-bold text-slate-800 mb-4">Family Nav</h3>
        <ul className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
          {NAV_ITEMS.map((item) => (
            <li key={item.to} className="shrink-0">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600/90 text-white shadow'
                      : 'text-slate-600 hover:bg-white/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <main className="flex-1 min-w-0 px-4 py-4 md:pl-64">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route element={<Shell />}>
            <Route path="/ostar" element={<Ostar />} />
            <Route path="/somma" element={<Somma />} />
            <Route path="/michael" element={<Michael />} />
            <Route path="/zazi" element={<Zazi />} />
            <Route path="/parents" element={<Parents />} />
            <Route path="/krack" element={<Twin userId="krack" name="Krack (Kelechi)" age={16} />} />
            <Route path="/krayz" element={<Twin userId="krayz" name="Krayz (Tochi)" age={16} />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
