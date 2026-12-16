import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { GlassCard } from './GlassPanel';
import { storageEngine } from '../services/storageEngine';

const GRADIENTS = {
  gold: 'linear-gradient(135deg,#fbbf24,#d97706)',
  pink: 'linear-gradient(135deg,#ec4899,#db2777)',
  red: 'linear-gradient(135deg,#ef4444,#dc2626)',
  lavender: 'linear-gradient(135deg,#c4b5fd,#8b5cf6)',
  cobalt: 'linear-gradient(135deg,#60a5fa,#2563eb)',
  slate: 'linear-gradient(135deg,#94a3b8,#475569)',
  emerald: 'linear-gradient(135deg,#34d399,#059669)',
};

const WALLET_COLORS = {
  krack: 'cobalt',
  krayz: 'cobalt',
  somma: 'pink',
  ostar: 'gold',
  michael: 'red',
  zazi: 'lavender',
  parents: 'slate',
};

export function StarWallet({ userId, className = '' }) {
  const [stars, setStars] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    let active = true;
    storageEngine.get(`stars:${userId}`).then((v) => {
      if (active) setStars(Number(v || 0));
    });
    return () => {
      active = false;
    };
  }, [userId]);

  const save = (n) => {
    setStars(n);
    storageEngine.set(`stars:${userId}`, n);
    setAnimate(true);
    setTimeout(() => setAnimate(false), 300);
  };

  return (
    <GlassCard className={className}>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white transition-transform duration-300 ${
              animate ? 'scale-110' : 'scale-100'
            }`}
            style={{ background: GRADIENTS[WALLET_COLORS[userId]] || GRADIENTS.emerald }}
          >
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Star Wallet</div>
            <div className="text-2xl font-bold text-slate-800">
              {stars} <span className="text-lg text-slate-500">stars</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:block text-xs text-slate-500">
          <Star className="w-4 h-4 inline mr-1" /> add stars
        </div>
      </div>
      <div className="px-4 py-3 border-t border-white/60 flex gap-2">
        <button
          onClick={() => save(stars + 1)}
          className="flex-1 py-2 rounded-xl border border-white/60 bg-white/40 text-sm font-semibold text-slate-700 hover:bg-white/60 transition-colors"
        >
          +1 Star
        </button>
        <button
          onClick={() => save(stars + 5)}
          className="flex-1 py-2 rounded-xl border border-white/60 bg-white/40 text-sm font-semibold text-slate-700 hover:bg-white/60 transition-colors"
        >
          +5 Stars
        </button>
      </div>
    </GlassCard>
  );
}

export default StarWallet;
