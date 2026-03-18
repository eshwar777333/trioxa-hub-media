import React from 'react';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="w-10 h-10 bg-black border border-white/10 rounded-xl flex items-center justify-center shadow-2xl overflow-hidden group-hover:border-primary/50 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        <svg viewBox="0 0 100 100" className="w-8 h-8 text-white relative z-10" fill="currentColor">
          {/* Tesla-inspired Futuristic T */}
          {/* Top curved bar with sharp tapered ends */}
          <path d="M15 25 Q 50 12 85 25 L 85 30 Q 50 18 15 30 Z" />
          {/* Tapered vertical stem with a sharp point at the bottom */}
          <path d="M44 35 L 56 35 L 53 80 Q 50 85 47 80 Z" />
          {/* Subtle glowing accent at the very bottom */}
          <path d="M46 88 Q 50 92 54 88 L 54 90 Q 50 94 46 90 Z" className="text-primary" />
        </svg>
      </div>
      <div className="absolute -inset-2 bg-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
