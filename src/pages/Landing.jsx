import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, Sparkles, Heart, ShieldCheck, Music, Palette, BookOpen, CloudDownload, CloudUpload } from 'lucide-react';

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

const twins = [
  {
    id: 'krack',
    name: 'Krack (Kelechi)',
    title: 'Twin Builder — Age 16',
    subtitle: 'STEM & CSAT Prep',
    color: 'emerald',
    avatar: '👦',
    color2: 'neon-green',
  },
  {
    id: 'krayz',
    name: 'Krayz (Tochi)',
    title: 'Twin Builder — Age 16',
    subtitle: 'STEM & CSAT Prep',
    color: 'cobalt',
    avatar: '👦',
    color2: 'electric-blue',
  },
];

const epico = {
  name: 'Epico AI Mentor',
  subtitle: 'In Loving Memory of Late Dr. Engr. Njasi Okereke Okore Paul',
  description: 'Warm, wise, encouraging family AI mentor modeled after late Dr. Engr. Njasi Okereke Okore Paul. Adapts tone by age: playful stories for Zazi & Michael; interactive science & math for Ostar & Somma; engineering & Python mentoring for twin builders.',
};

const features = [
  { icon: '🎮', title: 'Gamified Learning', desc: 'Star wallets, math speed games, trivia challenges that award stars for every win.' },
  { icon: '📚', title: 'Age-Tailored Dashboards', desc: 'Each child gets their own world — Samuel (Gold), Nmesoma (Pink), Chiemerie (Red), Chizaram (Lavender/Mint).' },
  { icon: '👨‍👩‍👧‍👦', title: 'Parent Control Hub', desc: '4-digit PIN protected. Manage stars, create tasks, approve rewards, and back up/restore family data as JSON.' },
  { icon: '🤖', title: 'Epico AI Mentor', desc: 'Warm,wise, encouraging AI mentor adapted by age. Accessible from every dashboard via a glowing drawer.' },
  { icon: '💬', title: 'Family Live Chat', desc: 'Real-time chat room across all dashboards. Group channel "Christian & Okorie House". Emoji reactions & doodle sharing.' },
  { icon: '🎨', title: 'Korean Glassmorphism UI', desc: 'Frosted glass panels, backdrop-blur-xl, glowing borders, rounded pill cards, bouncy micro-animations.' },
];

const family = {
  dad: 'Mr. Onyebuchi Christian',
  mum: 'Mrs. Esther Okorie',
  late: 'Late Dr. Engr. Njasi Okereke Okore Paul (Epico)',
  twins: 'Kelechi & Tochi Okereke',
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 px-4 md:px-6 py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 md:mb-20">
          <nav className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-400 to-pink-500 flex items-center justify-center text-white shadow-lg"
              >
                <Users className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-slate-800 tracking-tight">
                Christian & Okorie <span className="text-gold-500">Family Hub</span>
              </span>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center gap-4">
                <a href="/login" className="btn-glow px-5 py-2.5 text-lg font-medium">
                  Enter the Hub
                </a>
              </div>
            </div>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl lg:text-9xl font-bold text-center text-slate-900 mb-6 tracking-tighter"
          >
            Every child gets their{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-pink-500">
              own world.
            </span>
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            A warm, safe glassmorphism play-space for the Christian & Okorie family. Mr.
            Onyebuchi Christian & Mrs. Esther Okorie's four children — Samuel (Ostar), Nmesoma
            (Somma), Chiemerie (Michael) & Chizaram (Zazi) — each have a colorful world built
            just for them, and parents get a gentle control hub.
          </p>
        </header>

        {/* Twins Section */}
        <section className="mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-slate-800 mb-6 text-center"
          >
            Twin Builders — Age 16
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {twins.map((t) => (
              <div
                key={t.id}
                className="glass-card p-6 rounded-2xl text-center border-l-4 border-" + t.color
              >
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 " + t.color2 + "20">
                  {t.avatar}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">{t.name}</h3>
                <p className="text-sm text-slate-500">{t.title}</p>
                <p className="text-xs text-slate-400">{t.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Epico AI Mentor */}
        <section className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-3xl text-center border-l-4 border-emerald-500"
          >
            <div className="text-4xl mb-3">🤖</div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Epico AI Mentor</h3>
            <p className="text-slate-500 mb-4">{epico.subtitle}</p>
            <p className="text-sm text-slate-500 leading-relaxed">{epico.description}</p>
            <a href="/login" className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-colors">
              <Star className="w-4 h-4" /> Connect with Epico
            </a>
          </motion.div>
        </section>

        {/* Kids Showcase */}
        <section className="mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-slate-800 mb-8 text-center"
          >
            Meet the Children
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kids.map((k) => (
              <div
                key={k.id}
                className="glass-card p-5 rounded-3xl text-center border-l-4 border-" + k.color
              >
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg">
                  {k.avatar}
                </div>
                <h3 className="font-bold text-slate-800 mb-1">{k.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{k.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl font-bold text-slate-800 mb-8 text-center"
          >
            Features
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.icon}
                className="glass-card p-6 rounded-2xl text-center border border-white/60"
              >
                <div className="w-12 h-12 rounded-2xl mx-auto mb-5 " + f.icon.substring(0,1) + "text-gold-500">
                  {f.icon}
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-3">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Family Section */}
        <section className="mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold text-slate-800 mb-8 text-center"
          >
            The Family
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center text-2xl font-bold mb-3">D</div>
              <h4 className="font-bold text-slate-800">Mr. Onyebuchi Christian</h4>
              <p className="text-sm text-slate-500">Father & Provider</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-2xl font-bold mb-3">M</div>
              <h4 className="font-bold text-slate-800">Mrs. Esther Okorie</h4>
              <p className="text-sm text-slate-500">Mother & Nurturer</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 flex items-center justify-center text-2xl font-bold mb-3">T</div>
              <h4 className="font-bold text-slate-800">Kelechi &amp; Tochi</h4>
              <p className="text-sm text-slate-500">Twin Builders, Age 16</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-20 pt-12 border-t border-white/60">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-10 rounded-3xl text-center border-l-4 border-gold-500"
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Ready to Begin?</h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Mr. Onyebuchi Christian & Mrs. Esther Okorie welcome you to the Family Hub. 
              Enter as a child to explore their world, or as a parent to manage the hub.
            </p>
            <div className="flex flex-col md:flex-row gap-3 justify-center">
              <a href="/login" className="btn-glow px-8 py-3.5 text-lg font-medium">
                Enter as a Child
              </a>
              <a href="/login" className="px-8 py-3.5 text-lg font-medium border border-white/60 bg-white/50 hover:bg-white/70 transition-colors">
                Parent PIN: 1234
              </a>
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
}
