import React from 'react';

export function GlassPanel({ children, className = '', padding = 'p-6' }) {
  return (
    <section className={`glass-panel ${padding} ${className}`}>{children}</section>
  );
}

export function GlassCard({ children, className = '', padding = 'p-4' }) {
  return (
    <div className={`glass-card ${padding} ${className}`}>{children}</div>
  );
}
