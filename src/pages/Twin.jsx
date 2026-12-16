import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Check, Trash2, BookOpen } from 'lucide-react';
import { StarWallet } from '../components/StarWallet';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

export default function Twin({ userId, name, age }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const key = `${userId}:study`;

  useEffect(() => {
    let active = true;
    storageEngine.get(key).then((v) => {
      if (active) setTasks(v || []);
    });
    return () => {
      active = false;
    };
  }, [key]);

  const persist = (next) => {
    setTasks(next);
    storageEngine.set(key, next);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    persist([...tasks, { id: Date.now(), text: newTask.trim(), done: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    persist(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    persist(tasks.filter((t) => t.id !== id));
  };

  return (
    <GlassPanel className="max-w-3xl mx-auto" padding="p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-6">
          <StarWallet userId={userId} className="w-full" />

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-emerald-500" /> Study Checklist
              </h3>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-100 px-2 py-1 rounded-full">
                Age {age}
              </span>
            </div>
            <form onSubmit={addTask} className="mb-4 flex gap-2">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add a study goal..."
                className="glass-input flex-1 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 transition-colors flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>
            <ul className="space-y-2">
              {tasks.map((t) => (
                <li key={t.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                    className="w-4 h-4 text-emerald-500 rounded"
                  />
                  <span className={`flex-1 text-sm ${t.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {t.text}
                  </span>
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="text-slate-400 hover:text-rose-500"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </li>
              ))}
              {tasks.length === 0 && (
                <li className="text-xs text-slate-400 text-center py-2">No study goals yet. Add one above!</li>
              )}
            </ul>
          </GlassCard>
        </div>

        <div className="flex-1 min-w-0">
          <GlassCard className="p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-4xl mx-auto mb-5 shadow-lg">
                👦
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{name}</h2>
              <p className="text-sm text-slate-500 mb-6">Twin Builder — Age {age}</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold">
                <BookOpen className="w-4 h-4" /> STEM &amp; CSAT Prep
              </div>
              <p className="mt-6 text-sm text-slate-600 leading-relaxed">
                Welcome to your builder space. Track study goals, earn stars for every win,
                and keep your streak going.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                <div className="bg-white/50 rounded-xl p-3 border border-white/60">
                  <div className="text-xs text-slate-500">Goals done</div>
                  <div className="text-xl font-bold text-emerald-600 flex items-center gap-1">
                    <Check className="w-4 h-4" /> {tasks.filter((t) => t.done).length}
                  </div>
                </div>
                <div className="bg-white/50 rounded-xl p-3 border border-white/60">
                  <div className="text-xs text-slate-500">Goals total</div>
                  <div className="text-xl font-bold text-slate-700">{tasks.length}</div>
                </div>
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </div>
    </GlassPanel>
  );
}
