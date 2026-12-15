import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowRight, User, Shield, Sparkles } from 'lucide-react';

const ROUTE_MAP = {
  KRACK: { to: '/krack', avatar: '👦', label: 'Krack (Kelechi)', color: 'emerald' },
  KRAYZ: { to: '/krayz', avatar: '👦', label: 'Krayz (Tochi)', color: 'cobalt' },
  SOMMA: { to: '/somma', avatar: '👧', label: 'Somma (Nmesoma)', color: 'pink' },
  OSTAR: { to: '/ostar', avatar: '👦', label: 'Ostar (Osinachi)', color: 'gold' },
  MICHAEL: { to: '/michael', avatar: '🧒', label: 'Michael (Chiemerie)', color: 'red' },
  ZAZI: { to: '/zazi', avatar: '👶', label: 'Zazi (Chizaram)', color: 'lavender' },
  DAD: { to: '/parents', avatar: '👨', label: 'Dad', color: 'slate' },
  MUM: { to: '/parents', avatar: '👩', label: 'Mum', color: 'amber' },
};

export default function Login() {
  const navigate = useNavigate();
  const { login, pinVerified, verifyPin } = useAuth();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinInput, setPinInput] = useState('');

  const handleEnter = () => {
    const key = code.trim().toUpperCase();
    setError('');
    if (!key) return;

    const target = ROUTE_MAP[key];
    if (!target) {
      setError("I don't recognize that name yet. Try KRACK, KRAYZ, SOMMA, OSTAR, MICHAEL, ZAZI, DAD or MUM.");
      return;
    }

    if (target.to === '/parents') {
      setShowPin(true);
      return;
    }

    login(key);
    navigate(target.to);
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    verifyPin(pinInput).then((ok) => {
      if (ok) {
        setShowPin(false);
        setPinInput('');
        navigate('/parents');
      } else {
        setError('Wrong PIN. Try again (default: 1234).');
        setPinInput('');
      }
    });
  };

  const autoFill = (key) => {
    setCode(key);
    setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-gold-200/30 rounded-full blur-[100px] -translate-y-1/3 animate-pulse" />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-pink-200/30 rounded-full blur-[100px] translate-y-1/4 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="glass-panel w-full max-w-md p-8 md:p-12 rounded-[2rem] shadow-2xl border-white/80">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Shield className="w-7 h-7 text-gold-500" />
            <Sparkles className="w-7 h-7 text-pink-500" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome Home</h2>
          <p className="text-slate-500 text-sm">Christian & Okorie Family Hub</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleEnter(); }} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Who are you?
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoCapitalize="characters"
                spellCheck={false}
                autoComplete="off"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
                placeholder="Type your name (KRACK / KRAYZ / SOMMA / OSTAR / MICHAEL / ZAZI / DAD / MUM)"
                className="glass-input pl-10 pr-4 py-3.5 text-lg text-slate-900 font-medium rounded-2xl"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!code.trim()}
            className="btn-glow w-full py-3.5 text-lg font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2"
          >
            Enter <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-sm">
            {error}
          </div>
        )}

        <div className="mt-8">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            Quick tap (little ones)
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[ROUTE_MAP.MICHAEL, ROUTE_MAP.ZAZI, ROUTE_MAP.SOMMA, ROUTE_MAP.KRACK, ROUTE_MAP.KRAYZ, ROUTE_MAP.OSTAR].map((kid) => (
              <button
                key={kid.to}
                onClick={() => autoFill(Object.entries(ROUTE_MAP).find(([, v]) => v === kid)?.[0] || kid.to.slice(1))}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/70 bg-white/60 backdrop-blur text-slate-700 text-sm font-semibold hover:bg-white/80 hover:shadow-md transition-all duration-200"
              >
                <span className="text-xl">{kid.avatar}</span>
                <span>{kid.label}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Parents enter DAD or MUM, then the 4-digit PIN (default{' '}
          <span className="font-mono font-bold text-gold-600">1234</span>).
        </p>
      </div>

      {showPin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/40">
          <div className="glass-panel p-8 rounded-[2rem] text-center max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Parent PIN</h3>
            <p className="text-sm text-slate-500 mb-6">Enter the 4-digit PIN to open the Parents Hub</p>
            <form onSubmit={handlePinSubmit} className="flex flex-col gap-3">
              <input
                type="password"
                maxLength="4"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                autoComplete="off"
                className="glass-input text-center text-lg font-mono text-slate-900 tracking-widest rounded-xl"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gold-500 text-white font-semibold hover:bg-gold-600 transition-colors shadow-md"
              >
                Unlock
              </button>
            </form>
            <button
              onClick={() => { setShowPin(false); setPinInput(''); }}
              className="mt-4 text-xs text-slate-400 hover:text-slate-600 underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
