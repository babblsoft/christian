import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, BookOpen, Edit, Save, Trash2, Check, ChevronRight } from 'lucide-react';
import { StarWallet } from '../components/StarWallet';
import { GlassPanel, GlassCard } from '../components/GlassPanel';
import { storageEngine } from '../services/storageEngine';

const DIARY_KEY = 'somma:diary';
const READ_KEY = 'somma:reading';

const TRIVIA_QUESTIONS = [
  { q: 'What is the capital of Nigeria?', options: ['Abuja', 'Lagos', 'Kano'], answer: 'Abuja' },
  { q: 'How many colors are in a rainbow?', options: ['5', '7', '9'], answer: '7' },
  { q: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter'], answer: 'Mars' },
  { q: 'What is 11 + 11?', options: ['20', '22', '21'], answer: '22' },
  { q: 'Who is Samuel\'s big sister?', options: ['Nmesoma', 'Esther', 'Zazi'], answer: 'Nmesoma' },
];

export default function Somma() {
  const [diary, setDiary] = useState([]);
  const [entryText, setEntryText] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [reading, setReading] = useState([]);
  const [bookTitle, setBookTitle] = useState('');
  const [pages, setPages] = useState('');

  const [qIndex, setQIndex] = useState(0);
  const [triviaScore, setTriviaScore] = useState(0);
  const [triviaDone, setTriviaDone] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    storageEngine.get(DIARY_KEY).then((v) => setDiary(v || []));
    storageEngine.get(READ_KEY).then((v) => setReading(v || []));
  }, []);

  const saveEntry = (e) => {
    e.preventDefault();
    if (!entryText.trim()) return;
    const entry = {
      id: editingId || Date.now(),
      text: entryText.trim(),
      date: new Date().toLocaleDateString(),
    };
    const next = editingId
      ? diary.map((d) => (d.id === editingId ? entry : d))
      : [...diary, entry];
    setDiary(next);
    setEntryText('');
    setEditingId(null);
    storageEngine.set(DIARY_KEY, next);
  };

  const editEntry = (id) => {
    const d = diary.find((x) => x.id === id);
    if (d) {
      setEntryText(d.text);
      setEditingId(id);
    }
  };

  const deleteEntry = (id) => {
    setDiary(diary.filter((d) => d.id !== id));
    storageEngine.set(DIARY_KEY, diary.filter((d) => d.id !== id));
  };

  const addBook = (e) => {
    e.preventDefault();
    if (!bookTitle.trim() || !pages.trim()) return;
    const book = { id: Date.now(), title: bookTitle.trim(), pages: Number(pages), done: false };
    setReading([...reading, book]);
    setBookTitle('');
    setPages('');
    storageEngine.set(READ_KEY, [...reading, book]);
  };

  const toggleBook = (id) => {
    const next = reading.map((b) => (b.id === id ? { ...b, done: !b.done } : b));
    setReading(next);
    storageEngine.set(READ_KEY, next);
  };

  const currentQ = TRIVIA_QUESTIONS[qIndex];
  const nextQuestion = () => {
    setSelected(null);
    if (qIndex + 1 >= TRIVIA_QUESTIONS.length) {
      setTriviaDone(true);
      return;
    }
    setQIndex(qIndex + 1);
  };
  const pickAnswer = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === currentQ.answer) {
      setTriviaScore((s) => s + 1);
      storageEngine.get('stars:somma').then((v) => {
        storageEngine.set('stars:somma', Number(v || 0) + 1);
      });
    }
  };

  return (
    <GlassPanel className="max-w-4xl mx-auto" padding="p-6 md:p-8">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0 space-y-6 lg:w-[48%]">
          <StarWallet userId="somma" className="w-full" />

          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Edit className="w-5 h-5 text-pink-500" /> Secret Diary
              </h3>
              <span className="text-xs text-pink-600 font-bold bg-pink-100 px-2 py-1 rounded-full">Age 11</span>
            </div>
            <form onSubmit={saveEntry} className="mb-4">
              <textarea
                value={entryText}
                onChange={(e) => setEntryText(e.target.value)}
                placeholder="Write your secret thoughts here... (only you can read this)"
                rows="3"
                className="glass-input w-full mb-3 text-sm resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Save className="w-4 h-4 mr-2" />
                {editingId ? 'Update Entry' : 'Save Entry'}
              </button>
            </form>
            <div className="space-y-3">
              {diary
                .slice()
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map((d) => (
                  <div
                    key={d.id}
                    className="bg-white/50 rounded-xl p-3 border border-white/60 relative"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-pink-600 font-bold">{d.date}</span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => editEntry(d.id)}
                          className="p-1 text-pink-500 hover:text-pink-700"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => deleteEntry(d.id)}
                          className="p-1 text-slate-400 hover:text-rose-500"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-slate-700">{d.text}</p>
                  </div>
                ))}
              {diary.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No diary entries yet. Write your first one!</p>
              )}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-pink-500" /> Reading Tracker
              </h3>
            </div>
            <form onSubmit={addBook} className="mb-4 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="Book title"
                className="glass-input flex-1 text-sm"
              />
              <input
                type="number"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                placeholder="Pages"
                className="glass-input w-20 text-sm"
              />
              <button type="submit" className="px-4 py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition-colors text-sm">
                Add
              </button>
            </form>
            <ul className="space-y-2">
              {reading.map((b) => (
                <li key={b.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={b.done}
                    onChange={() => toggleBook(b.id)}
                    className="w-4 h-4 text-pink-500 rounded"
                  />
                  <span className={`text-sm ${b.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {b.title} <span className="text-xs text-slate-400">({b.pages} pages)</span>
                  </span>
                </li>
              ))}
              {reading.length === 0 && (
                <li className="text-xs text-slate-400 text-center py-2">No books tracked yet.</li>
              )}
            </ul>
          </GlassCard>
        </div>

        <div className="flex-1 min-w-0 lg:w-[52%]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Star className="w-5 h-5 text-pink-500" /> Word Trivia
              </h3>
              <span className="text-xs text-pink-600 font-bold bg-pink-100 px-2 py-1 rounded-full">{triviaDone ? 'Done' : `Q${qIndex + 1}/${TRIVIA_QUESTIONS.length}`}</span>
            </div>
            {triviaDone ? (
              <div className="text-center py-10">
                <div className="text-6xl font-bold text-pink-500 mb-2">{triviaScore}</div>
                <p className="text-lg text-slate-700 mb-6">
                  You scored <span className="font-bold text-pink-600">{triviaScore}</span> stars!
                </p>
                <button
                  onClick={() => { setQIndex(0); setTriviaScore(0); setTriviaDone(false); setSelected(null); }}
                  className="px-6 py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition-colors"
                >
                  Play Again
                </button>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-xl font-semibold text-slate-700 mb-6">{currentQ.q}</p>
                <div className="space-y-2">
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => pickAnswer(opt)}
                      disabled={selected !== null}
                      className={`w-full py-3 rounded-xl border text-sm font-semibold transition-all ${
                        selected === null
                          ? 'bg-white/50 border-white/70 text-slate-700 hover:bg-white/70'
                          : opt === currentQ.answer
                          ? 'bg-green-100 border-green-300 text-green-700'
                          : opt === selected
                          ? 'bg-rose-100 border-rose-300 text-rose-700'
                          : 'bg-white/50 border-white/70 text-slate-600'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {selected !== null && (
                  <div className="mt-4 flex justify-center">
                    <button
                      onClick={nextQuestion}
                      className="px-6 py-2 rounded-xl bg-pink-500 text-white font-bold hover:bg-pink-600 transition-colors"
                    >
                      Next Question <ChevronRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </GlassPanel>
  );
}
