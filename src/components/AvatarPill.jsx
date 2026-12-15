import React from 'react';

export function AvatarPill({ avatar, label, color = 'emerald', onTap, selected = false }) {
  return (
    <button
      onClick={onTap}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all ${
        selected
          ? `bg-white/80 border-white shadow-md scale-105`
          : `bg-white/55 border-white/70 hover:bg-white/75`
      }`}
    >
      <span className={`text-xl ${selected ? 'scale-110' : 'scale-100'} transition-transform duration-200`}>
        {avatar}
      </span>
      <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{label}</span>
    </button>
  );
}
