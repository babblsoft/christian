/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gold: { 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', glow: '#fde047' },
        pink: { 400: '#f472b6', 500: '#ec4899', 600: '#db2777', glow: '#fce7f3' },
        red: { 400: '#f87171', 500: '#ef4444', 600: '#dc2626', glow: '#ffe7e7' },
        lavender: { 400: '#c4b5fd', 500: '#a78bfa', 600: '#8b5cf6', glow: '#f0e9ff' },
        mint: { 400: '#a7f3d0', 500: '#34d399', 600: '#10b981', glow: '#ecfdf5' },
        emerald: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
        slate: { 400: '#94a3b8', 500: '#64748b', 600: '#475569' },
        glass: { bg: 'rgba(255, 255, 255, 0.55)', border: 'rgba(255, 255, 255, 0.75)', shadow: 'rgba(0, 0, 0, 0.08)' },
      },
      animation: {
        'bounce-bouncy': 'bounce 0.55s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,255,255,0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(255,255,255,0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
};
