import React from 'react';
import { Play, Sparkles } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', onClick, className = '' }) => {
  const config = {
    sm: {
      box: 'w-7 h-7 rounded-lg',
      play: 'w-3.5 h-3.5',
      spark: 'w-2 h-2 -top-0.5 -right-0.5',
      text: 'text-lg'
    },
    md: {
      box: 'w-9 h-9 rounded-xl',
      play: 'w-4 h-4',
      spark: 'w-2.5 h-2.5 -top-1 -right-1',
      text: 'text-xl'
    },
    lg: {
      box: 'w-12 h-12 rounded-2xl',
      play: 'w-5 h-5',
      spark: 'w-3.5 h-3.5 -top-1 -right-1',
      text: 'text-3xl'
    }
  }[size];

  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2.5 cursor-pointer group select-none ${className}`}
    >
      {/* Unique Brand Emblem */}
      <div className="relative shrink-0">
        <div className={`${config.box} bg-gradient-to-tr from-[#99050d] via-[#e50914] to-[#ff523b] flex items-center justify-center text-white shadow-lg shadow-[#e50914]/30 ring-2 ring-white/15 group-hover:scale-105 group-hover:ring-white/35 group-hover:rotate-[-3deg] transition-all duration-300 relative overflow-hidden`}>
          {/* Subtle shine diagonal */}
          <div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine" />

          {/* Icon mark */}
          <Play className={`${config.play} fill-white text-white translate-x-[1px] drop-shadow-sm`} />
        </div>

        {/* Decorative corner sparkle */}
        <div className={`absolute ${config.spark} text-amber-400 opacity-90 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 pointer-events-none`}>
          <Sparkles className="w-full h-full fill-amber-400 animate-pulse" />
        </div>
      </div>

      {/* Brand Typography */}
      <span className={`font-black tracking-tight text-white font-sans flex items-center gap-0.5 ${config.text}`}>
        Drama<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e50914] via-[#ff4d30] to-[#ff8f70]">Map</span>
      </span>
    </div>
  );
};
