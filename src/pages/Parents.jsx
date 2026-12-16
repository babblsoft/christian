import React, { useState, useEffect, useRef } from 'react';
import { Star, Users, Plus, Check, Trash2, Upload, Download, ShieldCheck } from 'lucide-react';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

const CHILDREN = [
  { id: 'ostar', name: 'Ostar (Samuel)', age: 9, gender: 'Male', color: 'gold', avatar: '👦' },
  { id: 'somma', name: 'Somma (Nmesoma)', age: 11, gender: 'Female', color: 'pink', avatar: '👧' },
  { id: 'michael', name: 'Michael (Chiemerie)', age: 6, gender: 'Male', color: 'red', avatar: '🧒' },
  { id: 'zazi', name: 'Zazi (Chizaram)', age: 4, gender: 'Female', color: 'lavender', avatar: '👶' },
];

export default function Parents() {
  const [stars, setStars] = useState({});
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [assignedTo, setAssignedTo] = useState('ostar');
  const [rewards, setRewards] = useState([
    { id: 1, name: 'Ice cream treat', cost: 5 },
    { id: 2, name: 'Extra 30 min playtime', cost: 3 },
    { id: 3, name: 'Pick the movie', cost: 7 },
  ]);
  const [newReward, setNewReward] = useState('');
  const [newRewardCost, setNewRewardCost] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      const s = {};
      for (const c of CHILDREN) {
        s[c.id] = Number(await storageEngine.get(`stars:${c.id}`) || 0);
      }
      setStars(s);
      storageEngine.get('parents:tasks').then((v) => {
        if (Array.isArray(v)) setTasks(v);
      });
      storageEngine.get('parents:rewards').then((v) => {
        if (Array.isArray(v)) setRewards(v);
      });
    };
    load();
  }, []);

  const addStars = (id, amount) => {
    const next = { ...stars, [id]: (stars[id] || 0) + amount };
    setStars(next);
    storageEngine.set(`stars:${id}`, next[id]);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const t = { id: Date.now(), text: newTask.trim(), to: assignedTo, done: false };
    setTasks([...tasks, t]);
    setNewTask('');
    storageEngine.set('parents:tasks', [...tasks, t]);
  };

  const toggleTask = (id) => {
    const next = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    setTasks(next);
    storageEngine.set('parents:tasks', next);
  };

  const deleteTask = (id) => {
    const next = tasks.filter((t) => t.id !== id);
    setTasks(next);
    storageEngine.set('parents:tasks', next);
  };

  const addReward = (e) => {
    e.preventDefault();
    if (!newReward.trim() || !newRewardCost.trim()) return;
    const r = { id: Date.now(), name: newReward.trim(), cost: Number(newRewardCost) };
    setRewards([...rewards, r]);
    setNewReward('');
    setNewRewardCost('');
    storageEngine.set('parents:rewards', [...rewards, r]);
  };

  const redeemReward = (reward, childId) => {
    if ((stars[childId] || 0) < reward.cost) return;
    const nextStars = { ...stars, [childId]: (stars[childId] || 0) - reward.cost };
    setStars(nextStars);
    storageEngine.set(`stars:${childId}`, nextStars[childId]);
  };

  const deleteReward = (id) => {
    const next = rewards.filter((r) => r.id !== id);
    setRewards(next);
    storageEngine.set('parents:rewards', next);
  };

  const handleExport = async () => {
    const data = await storageEngine.exportJSON();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christian-okorie-family-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        await storageEngine.importJSON(data);
        const s = {};
        for (const c of CHILDREN) {
          s[c.id] = Number(await storageEngine.get(`stars:${c.id}`) || 0);
        }
        setStars(s);
        storageEngine.get('parents:tasks').then((v) => {
          if (Array.isArray(v)) setTasks(v);
        });
        storageEngine.get('parents:rewards').then((v) => {
          if (Array.isArray(v)) setRewards(v);
        });
        alert('Family data restored successfully!');
      } catch (err) {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <GlassPanel className="max-w-6xl mx-auto" padding="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="w-6 h-5 text-emerald-500" /> Parents Hub
          </h2>
          <p className="text-sm text-slate-500">Mr. Onyebuchi Christian & Mrs. Esther Okorie</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:bg-emerald-600 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" /> Backup JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-white/60 border border-white/70 text-sm font-bold text-slate-700 hover:bg-white/80 transition-colors flex items-center gap-2"
          >
            <Upload className="w-4 h-4" /> Restore
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
        </div>
      </div>

      <GlassCard className="p-6 mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Children's Star Balances</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {CHILDREN.map((c) => (
            <div key={c.id} className="bg-white/50 rounded-2xl p-4 border border-white/60 text-center relative group">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg border-2 border-white"
                   style={{ background: c.color === 'gold' ? 'linear-gradient(135deg,#fbbf24,#d97706)' : c.color === 'pink' ? 'linear-gradient(135deg,#ec4899,#db2777)' : c.color === 'red' ? 'linear-gradient(135deg,#ef4444,#dc2626)' : 'linear-gradient(135deg,#c4b5fd,#8b5cf6)' }}>
                {c.avatar}
              </div>
              <div className="text-sm font-semibold text-slate-700">{c.name}</div>
              <div className="text-xs text-slate-500">{c.age} y/o</div>
              <div className="mt-3 flex items-center justify-center gap-1">
                <span className="text-2xl font-bold text-gold-600">{stars[c.id] || 0}</span>
                <Star className="w-5 h-5 fill-gold-500 text-gold-500" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1">
                <button
                  onClick={() => addStars(c.id, 1)}
                  className="py-1.5 rounded-xl bg-white/40 border border-white/50 text-[10px] font-bold text-slate-600 hover:bg-white/60 transition-colors"
                >
                  +1
                </button>
                <button
                  onClick={() => addStars(c.id, 5)}
                  className="py-1.5 rounded-xl bg-gold-100 border border-gold-200 text-[10px] font-bold text-gold-700 hover:bg-gold-200 transition-colors"
                >
                  +5
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-500" /> Task Creator
            </h3>
            <form onSubmit={addTask} className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Task description (e.g. Brush teeth)"
                className="glass-input col-span-3 md:col-span-2 text-sm"
              />
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="glass-input text-sm"
              >
                {CHILDREN.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name.split(' ')[0]}
                  </option>
                ))}
              </select>
              <button type="submit" className="col-span-1 md:col-span-1 py-2.5 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors text-sm">
                Create
              </button>
            </form>
            <div className="mt-6 space-y-3">
              {tasks.map((t) => {
                const child = CHILDREN.find((c) => c.id === t.to);
                return (
                  <div key={t.id} className="flex items-center justify-between gap-3 bg-white/40 p-3 rounded-xl border border-white/50">
                    <div className="flex items-center gap-3 flex-1">
                      {child && (
                        <span
                          className="text-xs rounded-full px-2 py-0.5 text-[10px] font-bold"
                          style={{
                            background:
                              child.color === 'gold' ? '#fef3c7' : child.color === 'pink' ? '#fce7f3' : child.color === 'red' ? '#fee2e2' : '#f3e8ff',
                            color:
                              child.color === 'gold' ? 'text-gold-800' : child.color === 'pink' ? 'text-pink-800' : child.color === 'red' ? 'text-red-800' : 'text-purple-800',
                          }}
                        >
                          {child.name.split(' ')[0]}
                        </span>
                      )}
                      <span className={`text-sm ${t.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t.text}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleTask(t.id)}
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteTask(t.id)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
              {tasks.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No tasks created yet.</p>
              )}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" /> Reward Manager
          </h3>
          <form onSubmit={addReward} className="mb-6 flex flex-wrap gap-2">
            <input
              type="text"
              value={newReward}
              onChange={(e) => setNewReward(e.target.value)}
              placeholder="Reward name"
              className="glass-input flex-1 min-w-[120px] text-sm"
            />
            <input
              type="number"
              value={newRewardCost}
              onChange={(e) => setNewRewardCost(e.target.value)}
              placeholder="Cost"
              className="glass-input w-20 text-sm"
            />
            <button type="submit" className="px-3 py-2 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors text-sm">
              Add
            </button>
          </form>
          <div className="space-y-3">
            {rewards.map((r) => (
              <div key={r.id} className="bg-white/40 p-3 rounded-xl border border-white/50">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-700 truncate">{r.name}</div>
                    <div className="text-xs text-slate-500">{r.cost} stars</div>
                  </div>
                  <button
                    onClick={() => deleteReward(r.id)}
                    className="p-1 shrink-0 text-slate-400 hover:text-rose-500"
                    title="Delete reward"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {CHILDREN.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => redeemReward(r, c.id)}
                      disabled={(stars[c.id] || 0) < r.cost}
                      className={`flex-1 min-w-[60px] px-2 py-1 rounded text-[10px] font-bold border transition-all ${
                        (stars[c.id] || 0) < r.cost
                          ? 'border-white/40 text-slate-400 bg-white/20 cursor-not-allowed'
                          : 'border-white/60 bg-white/60 text-slate-700 hover:bg-white/70'
                      }`}
                    >
                      {c.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {rewards.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-4">No rewards set up yet.</p>
            )}
          </div>
        </GlassCard>
      </div>
    </GlassPanel>
  );
}
