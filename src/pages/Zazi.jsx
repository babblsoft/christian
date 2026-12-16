import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Music, Image, RotateCw, Save } from 'lucide-react';
import { StarWallet } from '../components/StarWallet';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

const PAINT_KEY = 'zazi:paint';

const ANIMALS = [
  { emoji: '🐶', sound: 'woof', color: '#f59e0b' },
  { emoji: '🐱', sound: 'meow', color: '#ec4899' },
  { emoji: '🐮', sound: 'moo', color: '#3b82f6' },
  { emoji: '🐷', sound: 'oink', color: '#f472b6' },
  { emoji: '🐔', sound: 'cluck', color: '#eab308' },
  { emoji: '🐸', sound: 'ribbit', color: '#22c55e' },
  { emoji: '🐘', sound: 'trumpet', color: '#a78bfa' },
  { emoji: '🦁', sound: 'roar', color: '#f97316' },
];

export default function Zazi() {
  const [paint, setPaint] = useState('');
  const [active, setActive] = useState(null);
  const audioCtxRef = useRef(null);
  const canvasRef = useRef(null);
  const brushRef = useRef('#f59e0b');

  const playSound = (type) => {
    try {
      const ctx = audioCtxRef.current || new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const freq = type === 'woof' ? 150 : type === 'meow' ? 320 : type === 'moo' ? 110 : type === 'oink' ? 180 : type === 'cluck' ? 400 : type === 'ribbit' ? 220 : type === 'trumpet' ? 130 : 250;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      // AudioContext may be blocked until user interaction; ignore silently
    }
  };

  const clearPaint = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, c.width, c.height);
    setPaint('');
    storageEngine.set(PAINT_KEY, '');
  };

  useEffect(() => {
    storageEngine.get(PAINT_KEY).then((v) => setPaint(v || ''));
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    let painting = false;
    const start = (e) => {
      painting = true;
      if (e.cancelable) e.preventDefault();
      ctx.strokeStyle = brushRef.current;
      const rect = c.getBoundingClientRect();
      const pos = e.touches ? e.touches[0] : e;
      ctx.beginPath();
      ctx.moveTo(pos.clientX - rect.left, pos.clientY - rect.top);
    };
    const move = (e) => {
      if (!painting) return;
      if (e.cancelable) e.preventDefault();
      const rect = c.getBoundingClientRect();
      const pos = e.touches ? e.touches[0] : e;
      ctx.lineTo(pos.clientX - rect.left, pos.clientY - rect.top);
      ctx.stroke();
    };
    const end = () => { painting = false; };
    c.addEventListener('mousedown', start);
    c.addEventListener('mousemove', move);
    c.addEventListener('mouseup', end);
    c.addEventListener('mouseleave', end);
    c.addEventListener('touchstart', start, { passive: false });
    c.addEventListener('touchmove', move, { passive: false });
    c.addEventListener('touchend', end);
    return () => {
      c.removeEventListener('mousedown', start);
      c.removeEventListener('mousemove', move);
      c.removeEventListener('mouseup', end);
      c.removeEventListener('mouseleave', end);
      c.removeEventListener('touchstart', start);
      c.removeEventListener('touchmove', move);
      c.removeEventListener('touchend', end);
    };
  }, []);

  const savePaint = () => {
    const data = canvasRef.current?.toDataURL('image/png');
    if (data) {
      setPaint(data);
      storageEngine.set(PAINT_KEY, data);
    }
  };

  return (
    <GlassPanel className="max-w-3xl mx-auto" padding="p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-6 lg:w-[48%]">
          <StarWallet userId="zazi" className="w-full" />

          <GlassCard className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Music className="w-5 h-5 text-lavender-500" /> Tap & Listen
              </h3>
              <span className="text-xs text-lavender-600 font-bold bg-lavender-100 px-2 py-1 rounded-full">Age 4</span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {ANIMALS.map((a, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActive(i);
                    playSound(a.sound);
                    storageEngine.get('stars:zazi').then((v) => {
                      storageEngine.set('stars:zazi', Number(v || 0) + 1);
                    });
                  }}
                  className={`aspect-square rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-200 ${
                    active === i ? 'scale-110 ring-6 ring-lavender-300' : 'bg-white/50 border border-white/60 hover:bg-white/70 shadow-sm'
                  }`}
                  style={{ backgroundColor: a.color + '20' }}
                >
                  <span className="text-5xl">{a.emoji}</span>
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="flex-1 min-w-0 space-y-6 lg:w-[52%]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Image className="w-5 h-5 text-mint-500" /> Finger Paint
              </h3>
            </div>
            <div className="relative bg-white/30 rounded-2xl border border-white/50 overflow-hidden aspect-square">
              <canvas ref={canvasRef} className="w-full h-full" width="400" height="400" />
            </div>
            <div className="flex gap-2 mt-3 justify-center">
              {ANIMALS.map((a, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPaint(a.color);
                    brushRef.current = a.color;
                  }}
                  className={`w-10 h-10 rounded-full border-2 border-white transition-all ${paint === a.color ? 'ring-4 ring-white scale-110' : ''}`}
                  style={{ backgroundColor: a.color }}
                />
              ))}
            </div>
            <div className="flex gap-3 mt-4 justify-center">
              <button
                onClick={savePaint}
                className="px-5 py-2 rounded-xl bg-mint-100 text-mint-700 text-sm font-bold hover:bg-mint-200 transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save
              </button>
              <button
                onClick={clearPaint}
                className="px-5 py-2 rounded-xl bg-white/60 text-slate-600 text-sm font-bold hover:bg-white/80 transition-colors flex items-center gap-2"
              >
                <RotateCw className="w-4 h-4" /> Clear
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </GlassPanel>
  );
}
