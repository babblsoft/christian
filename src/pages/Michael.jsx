import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Palette, ArrowRight } from 'lucide-react';
import { StarWallet } from '../components/StarWallet';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

const COUNT_KEY = 'michael:count';
const COLOR_KEY = 'michael:color';
const PAINT_KEY = 'michael:paint';

const ICONS = ['🍎', '🍌', '🍇', '🍓', '🍉', '🥝', '🍍', '🍒'];

export default function Michael() {
  const [countTarget, setCountTarget] = useState(3);
  const [countCurrent, setCountCurrent] = useState(0);
  const [countMsg, setCountMsg] = useState('');
  const [countDone, setCountDone] = useState(false);

  const [colorTarget, setColorTarget] = useState('red');
  const [colorSelected, setColorSelected] = useState(null);
  const [colorMsg, setColorMsg] = useState('');
  const [colorDone, setColorDone] = useState(false);

  const [paint, setPaint] = useState('');
  const canvasRef = useRef(null);
  const brushRef = useRef('#ef4444');

  const COLOR_OPTIONS = [
    { id: 'red', name: 'Red', emoji: '🔴', hex: '#ef4444' },
    { id: 'blue', name: 'Blue', emoji: '🔵', hex: '#3b82f6' },
    { id: 'yellow', name: 'Yellow', emoji: '🟡', hex: '#eab308' },
    { id: 'green', name: 'Green', emoji: '🟢', hex: '#22c55e' },
  ];

  useEffect(() => {
    storageEngine.get(COUNT_KEY).then((v) => setCountTarget(v != null ? Number(v) : 3));
    storageEngine.get(COLOR_KEY).then((v) => setColorTarget(v || 'red'));
    storageEngine.get(PAINT_KEY).then((v) => setPaint(v || ''));
  }, []);

  const nextCount = () => {
    const n = Math.floor(Math.random() * 6) + 2;
    setCountTarget(n);
    setCountCurrent(0);
    setCountMsg('');
    setCountDone(false);
  };

  const addOne = () => {
    if (countDone) return;
    setCountCurrent((c) => {
      const next = c + 1;
      if (next === countTarget) {
        setCountMsg('You did it!');
        setCountDone(true);
        storageEngine.get('stars:michael').then((v) => {
          storageEngine.set('stars:michael', Number(v || 0) + 1);
        });
      }
      return next;
    });
  };

  const pickColor = (id) => {
    setColorSelected(id);
    if (id === colorTarget) {
      setColorMsg('Match!');
      setColorDone(true);
      storageEngine.get('stars:michael').then((v) => {
        storageEngine.set('stars:michael', Number(v || 0) + 1);
      });
    } else {
      setColorMsg("Not quite");
    }
  };

  const nextColor = () => {
    const c = COLOR_OPTIONS[Math.floor(Math.random() * COLOR_OPTIONS.length)];
    setColorTarget(c.id);
    setColorSelected(null);
    setColorMsg('');
    setColorDone(false);
  };

  const clearPaint = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, c.width, c.height);
    setPaint('');
    storageEngine.set(PAINT_KEY, '');
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    let drawing = false;
    const point = (e) => {
      const rect = c.getBoundingClientRect();
      const src = e.touches ? e.touches[0] : e;
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    };
    const start = (e) => {
      if (e.cancelable) e.preventDefault();
      drawing = true;
      ctx.strokeStyle = brushRef.current;
      const p = point(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };
    const move = (e) => {
      if (!drawing) return;
      if (e.cancelable) e.preventDefault();
      const p = point(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const end = () => {
      drawing = false;
    };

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

  return (
    <GlassPanel className="max-w-3xl mx-auto" padding="p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-6 lg:w-[48%]">
          <StarWallet userId="michael" className="w-full" />

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-red-500" /> Counting Game
              </h3>
              <span className="text-xs text-red-600 font-bold bg-red-100 px-2 py-1 rounded-full">Age 6</span>
            </div>
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-2xl font-bold text-slate-700">Count to:</span>
              <span className="text-5xl font-bold text-red-500">{countTarget}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {ICONS.slice(0, countTarget).map((icon, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
                  className="text-6xl"
                >
                  {icon}
                </motion.div>
              ))}
            </div>
            <button
              onClick={addOne}
              disabled={countDone}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 text-white text-2xl font-bold shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-6 h-6 mr-2" /> Tap to Count
            </button>
            {countMsg && (
              <div className="mt-4 text-center text-xl font-bold text-green-600 animate-bounce-bouncy">{countMsg}</div>
            )}
          </GlassCard>
        </div>

        <div className="flex-1 min-w-0 space-y-6 lg:w-[52%]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Palette className="w-5 h-5 text-red-500" /> Color Match
              </h3>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-lg font-semibold text-slate-700">Find the {colorTarget} color:</span>
              <div
                className="w-10 h-10 rounded-full border-4 border-white shadow-md"
                style={{ backgroundColor: COLOR_OPTIONS.find((c) => c.id === colorTarget)?.hex }}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => pickColor(c.id)}
                  disabled={colorDone}
                  className={`flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border transition-all ${
                    colorSelected === c.id ? 'ring-4 ring-red-500 bg-white/80' : 'bg-white/50 border-white/70 hover:bg-white/75'
                  }`}
                >
                  <span className="text-3xl">{c.emoji}</span>
                  <span className="text-sm font-semibold text-slate-700">{c.name}</span>
                </button>
              ))}
            </div>
            {colorMsg && (
              <div className={`mt-5 text-center text-lg font-bold p-3 rounded-xl ${
                colorSelected === colorTarget ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
              }`}>{colorMsg}</div>
            )}
            {colorDone && (
              <button
                onClick={nextColor}
                className="mt-4 w-full py-2 rounded-xl bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-colors"
              >
                Next Color <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            )}
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-red-500" /> Finger Paint
              </h3>
            </div>
            <div className="relative bg-white/30 rounded-2xl border border-white/50 overflow-hidden aspect-square">
              <canvas ref={canvasRef} className="w-full h-full" width="300" height="300" />
            </div>
            <div className="flex gap-2 mt-3">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setPaint(c.hex);
                    brushRef.current = c.hex;
                  }}
                  className={`w-8 h-8 rounded-full border-2 border-white transition-all ${paint === c.hex ? 'ring-4 ring-white scale-110' : ''}`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500 text-center mt-2">Pick a color and paint!</p>
          </GlassCard>
        </div>
      </div>
    </GlassPanel>
  );
}
