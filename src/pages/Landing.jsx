import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, Sparkles, Heart, ShieldCheck } from 'lucide-react';

const kids = [
  {
    id: 'ostar',
    name: 'Ostar (Samuel, 9)',
    bio: "Master Osinachi Samuel Onyebuchi Christian — age 9. Royal Gold world.",
    color: 'from-gold-300 to-amber-500',
    glow: 'gold',
    avatar: '👦',
    icon: <Star size={22} fill="#f59e0b" />,
  },
  {
    id: 'somma',
    name: 'Somma (Nmesoma, 11)',
    bio: "Miss Nmesoma Favor — age 11. Rose Pink world.",
    color: 'from-pink-300 to-rose-500',
    glow: 'pink',
    avatar: '👧',
    icon: <Sparkles size={22} fill="#ec4899" />,
  },
  {
    id: 'michael',
    name: 'Michael (Chiemerie, 6)',
    bio: "Chiemerie Michael — age 6. Ruby Red world.",
    color: 'from-red-300 to-rose-500',
    glow: 'red',
    avatar: '🧒',
    icon: <Heart size={22} fill="#ef4444" />,
  },
  {
    id: 'zazi',
    name: 'Zazi (Chizaram, 4)',
    bio: "Chizaram Olivia — age 4. Soft Lavender & Mint world.",
    color: 'from-purple-300 to-emerald-300',
    glow: 'lavender',
    avatar: '👶',
    icon: <ShieldCheck size={22} fill="#a78bfa" />,
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-200/40 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/3 animate-pulse" />
        <div className="absolute top-1/2 right-1/5 w-96 h-96 bg-pink-200/40 rounded-full blur-[120px] translate-y-1/3 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-200/30 rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <nav className="flex items-center justify-between px-6 py-4 glass-card rounded-full shadow-lg">
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-400 to-pink-500 flex items-center justify-center text-white shadow-lg"
            >
              <Users className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              Christian & Okorie <span className="text-gold-500">Family Hub</span>
            </span>
          </div>
          <Link to="/login" className="btn-glow">
            Enter the Hub
          </Link>
        </nav>

        <div className="mt-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-center text-slate-900 tracking-tight leading-tight mb-8"
          >
            Every child gets their{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-pink-500">
              own world.
            </span>
          </motion.h1>
          <p className="text-center text-lg text-slate-600 max-w-2xl mx-auto mb-12">
            A warm, safe glassmorphism play-space for the Christian & Okorie family. Mr.
            Onyebuchi Christian & Mrs. Esther Okorie's four children — Samuel (Ostar), Nmesoma
            (Somma), Chiemerie (Michael) & Chizaram (Zazi) — each have a colorful world built
            just for them, and parents get a gentle control hub.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {kids.map((k) => (
              <Link
                key={k.id}
                to="/login"
                className="glass-card p-6 rounded-3xl hover:scale-[1.02] hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center border-l-4 border-transparent group-hover:border-white"
                style={{ borderImage: `linear-gradient(180deg, ${k.color}) 1` }}
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:animate-bounce-bouncy transition-all duration-300">
                  {k.avatar}
                </div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white mb-3 shadow-inner border-2 border-white"
                     style={{ background: k.color === 'from-gold-300 to-amber-500' ? 'linear-gradient(135deg,#fbbf24,#d97706)' : k.color === 'from-pink-300 to-rose-500' ? 'linear-gradient(135deg,#ec4899,#db2777)' : k.color === 'from-red-300 to-rose-500' ? 'linear-gradient(135deg,#ef4444,#dc2626)' : 'linear-gradient(135deg,#c4b5fd,#8b5cf6)' }}>
                  {k.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-1">{k.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{k.bio}</p>
              </Link>
            ))}
          </motion.div>

          <div className="mt-16 flex justify-center gap-4">
            <Link to="/login" className="btn-glow px-8 py-3 text-lg">
              Go to Login <span className="ml-2">→</span>
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 glass-card p-8 rounded-3xl max-w-2xl mx-auto border-l-4 border-emerald-400"
        >
          <div className="flex items-start gap-3 mb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-500 mt-0.5" />
            <h4 className="font-bold text-slate-800">For Parents</h4>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Parents (DAD / MUM) enter a 4-digit PIN to reach the control hub — manage all four
            children's stars, create tasks, approve rewards, and back up/restore the family data as
            JSON. Default PIN: <span className="font-mono text-gold-600 font-bold">1234</span>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
