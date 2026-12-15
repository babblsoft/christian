import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { storageEngine } from '../services/storageEngine';

export function StarWallet({ userId, className = '' }) {
  const { routes } = useAuth();
  const theme = routes[userId] || routes.parents;
  const [stars, setStars] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    storageEngine.get(`stars:${userId}`).then((v) => setStars(Number(v || 0)));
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
            className="w-9 h-9 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white"
            style={{
              background:
                theme.color === 'gold'
                  ? 'linear-gradient(135deg,#fbbf24,#d97706)'
                  : theme.color === 'pink'
                  ? 'linear-gradient(135deg,#ec4899,#db2777)'
                  : theme.color === 'red'
                  ? 'linear-gradient(135deg,#ef4444,#dc2626)'
                  : theme.color === 'lavender'
                  ? 'linear-gradient(135deg,#c4b5fd,#8b5cf6)'
                  : 'linear-gradient(135deg,#34d399,#059669)',
            }}
          >
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Star Wallet</div>
            <div className="text-2xl font-bold text-slate-800">{stars} <span className="text-lg text-slate-500">stars</span></div>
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
