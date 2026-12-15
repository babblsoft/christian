import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, Check, Plus, Trash2, Save, Image, RotateCw } from 'lucide-react';
import { StarWallet } from '../components/StarWallet';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

const DRAW_KEY = 'ostar:drawing';
const CHECK_KEY = 'ostar:checklist';

export default function Ostar() {
  const [game, setGame] = useState(null);
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState('');
  const [checklist, setChecklist] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [drawing, setDrawing] = useState('');
  const canvasRef = useRef(null);

  useEffect(() => {
    startMath();
    loadChecklist();
    loadDrawing();
  }, []);

  const startMath = useCallback(() => {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    setGame({ a, b, correct: a + b });
    setAnswer('');
    setMessage('');
  }, []);

  const checkAnswer = () => {
    const n = Number(answer);
    if (n === game.correct) {
      setMessage('Correct! +1 star');
      setMsgType('ok');
      storageEngine.get('stars:ostar').then((v) => {
        const cur = Number(v || 0);
        storageEngine.set('stars:ostar', cur + 1);
      });
      setTimeout(startMath, 900);
    } else {
      setMessage('Try again!');
      setMsgType('err');
    }
  };

  const loadChecklist = () => {
    storageEngine.get(CHECK_KEY).then((v) => setChecklist(v || []));
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const item = { id: Date.now(), text: newTask.trim(), done: false };
    setChecklist([...checklist, item]);
    setNewTask('');
    storageEngine.set(CHECK_KEY, [...checklist, item]);
  };

  const toggleTask = (id) => {
    const next = checklist.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    setChecklist(next);
    storageEngine.set(CHECK_KEY, next);
  };

  const deleteTask = (id) => {
    const next = checklist.filter((t) => t.id !== id);
    setChecklist(next);
    storageEngine.set(CHECK_KEY, next);
  };

  const loadDrawing = () => {
    storageEngine.get(DRAW_KEY).then((v) => {
      if (v) setDrawing(v);
    });
  };

  const saveDrawing = () => {
    const data = canvasRef.current?.toDataURL('image/png');
    if (data) {
      setDrawing(data);
      storageEngine.set(DRAW_KEY, data);
    }
  };

  const clearDrawing = () => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    setDrawing('');
    storageEngine.set(DRAW_KEY, '');
  };

  const startDraw = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    canvasRef.current.onmousemove = (ev) => {
      ctx.lineTo(ev.clientX - rect.left, ev.clientY - rect.top);
      ctx.stroke();
    };
    canvasRef.current.onmouseup = () => {
      canvasRef.current.onmousemove = null;
      canvasRef.current.onmouseup = null;
    };
  };

  const touchDraw = (e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const ctx = canvasRef.current.getContext('2d');
    const t = e.touches[0];
    ctx.beginPath();
    ctx.moveTo(t.clientX - rect.left, t.clientY - rect.top);
    canvasRef.current.ontouchmove = (ev) => {
      ev.preventDefault();
      const tt = ev.touches[0];
      ctx.lineTo(tt.clientX - rect.left, tt.clientY - rect.top);
      ctx.stroke();
    };
    canvasRef.current.ontouchend = () => {
      canvasRef.current.ontouchmove = null;
      canvasRef.current.ontouchend = null;
    };
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#f59e0b';
    c.addEventListener('mousedown', startDraw);
    c.addEventListener('touchstart', touchDraw, { passive: false });
    return () => {
      c.removeEventListener('mousedown', startDraw);
      c.removeEventListener('touchstart', touchDraw);
    };
  }, []);

  return (
    <GlassPanel className="max-w-4xl mx-auto" padding="p-6 md:p-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-6">
          <StarWallet userId="ostar" className="w-full" />
          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-gold-500" /> Quick Math
              </h3>
              <span className="text-xs text-gold-600 font-bold bg-gold-100 px-2 py-1 rounded-full">Age 9</span>
            </div>
            {game ? (
              <div className="text-center space-y-4">
                <div className="text-4xl font-bold text-slate-700 mb-2">
                  {game.a} <span className="text-gold-500">+</span> {game.b} = ?
                </div>
                <input
                  type="number"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value.replace(/\D/g, ''))}
                  className="glass-input text-center text-xl text-slate-900 w-32 mx-auto"
                  autoComplete="off"
                />
                <button
                  onClick={checkAnswer}
                  disabled={!answer}
                  className="w-full py-3 rounded-xl bg-gold-500 text-white font-bold hover:bg-gold-600 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4 mr-2" /> Check Answer
                </button>
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`text-sm font-semibold px-4 py-2 rounded-lg ${
                      msgType === 'ok' ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {message}
                  </motion.div>
                )}
              </div>
            ) : null}
          </GlassCard>
        </div>

        <div className="flex-1 min-w-0 space-y-6">
          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Image className="w-5 h-5 text-gold-500" /> Doodle Canvas
              </h3>
            </div>
            <div className="relative bg-white/40 rounded-2xl border border-white/60 overflow-hidden aspect-square">
              <canvas ref={canvasRef} className="w-full h-full" width="400" height="400" />
            </div>
            <p className="text-xs text-slate-500 text-center mt-2">
              Draw with your finger or mouse. Saved automatically.
            </p>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Check className="w-5 h-5 text-gold-500" /> Daily Checklist
              </h3>
              <button onClick={loadChecklist} className="text-xs text-gold-600 hover:text-gold-800 underline">
                Refresh
              </button>
            </div>
            <form onSubmit={addTask} className="mb-4 flex gap-2">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a daily task..."
                className="glass-input flex-1 text-sm"
              />
              <button type="submit" className="px-4 py-2 rounded-xl bg-gold-500 text-white text-sm font-bold hover:bg-gold-600 transition-colors">
                Add
              </button>
            </form>
            <ul className="space-y-2">
              {checklist.map((t) => (
                <li key={t.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="w-4 h-4 text-gold-500 rounded"
                  />
                  <span className={`text-sm ${t.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {t.text}
                  </span>
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="text-xs text-slate-400 hover:text-rose-500"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </li>
              ))}
              {checklist.length === 0 && (
                <li className="text-xs text-slate-400 text-center py-2">No tasks yet. Add one above!</li>
              )}
            </ul>
          </GlassCard>
        </div>
      </div>
    </GlassPanel>
  );
}
