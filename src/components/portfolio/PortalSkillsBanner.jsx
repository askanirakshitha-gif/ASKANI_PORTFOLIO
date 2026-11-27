import React from 'react';
import { portfolioData } from '../../data/portfolioData';

/**
 * Reusable 3D obsidian/purple portal banner with tilted marquee ribbons
 * flowing in and out of the doorway on either the left or right side.
 */
export default function PortalSkillsBanner({ side = 'left', items }) {
  const ribbonItems = items && items.length > 0 ? items : portfolioData.marqueeSkills;
  // Duplicate items enough times so shorter lists (like 6 project titles) fill ultra-wide screens seamlessly
  const baseText = ribbonItems.join('  •  ') + '  •  ';
  const ribbonText = ribbonItems.length < 10 ? `${baseText}${baseText}` : baseText;

  const isRight = side === 'right';

  return (
    <div className="relative w-full overflow-hidden py-14 sm:py-20 my-4 select-none">
      {/* Ambient Pink/Purple Glow behind Portal */}
      <div
        className={`absolute ${
          isRight ? 'right-6 sm:right-16' : 'left-6 sm:left-16'
        } top-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[#e879f9]/25 blur-[90px] pointer-events-none`}
      />

      <div
        className={`relative max-w-7xl mx-auto px-4 min-h-[240px] sm:min-h-[280px] flex items-center ${
          isRight ? 'justify-end' : 'justify-start'
        }`}
      >
        {/* LAYER 1 (z-10): Back Pillars & Glowing Pink/Purple Portal Core */}
        <div
          className={`relative z-10 shrink-0 w-36 h-48 sm:w-44 sm:h-60 ${
            isRight ? '-mr-2 sm:mr-2 scale-x-[-1]' : '-ml-2 sm:ml-2'
          }`}
        >
          <svg
            viewBox="0 0 180 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_25px_rgba(232,121,249,0.5)]"
          >
            <defs>
              <linearGradient id={`portalGlow-${side}`} x1="40" y1="30" x2="140" y2="210" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f472b6" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#c770f0" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.55" />
              </linearGradient>
              <pattern id={`obsidianTex-${side}`} width="24" height="24" patternUnits="userSpaceOnUse">
                <rect width="24" height="24" fill="#170b2b" />
                <rect x="2" y="2" width="6" height="6" fill="#2e1065" />
                <rect x="12" y="6" width="8" height="4" fill="#4c1d95" opacity="0.6" />
                <rect x="4" y="14" width="7" height="7" fill="#3b0764" />
                <rect x="15" y="15" width="5" height="5" fill="#7e22ce" opacity="0.45" />
              </pattern>
            </defs>

            {/* 3D Isometric Portal Back & Top/Bottom Frame */}
            <polygon points="22,22 142,8 164,20 44,34" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="18" y="22" width="128" height="205" rx="6" fill={`url(#obsidianTex-${side})`} stroke="#9333ea" strokeWidth="2.5" />

            {/* Inner Glowing Pink/Purple Portal Window */}
            <rect
              x="44"
              y="46"
              width="76"
              height="156"
              rx="4"
              fill={`url(#portalGlow-${side})`}
              stroke="#f0abfc"
              strokeWidth="2.5"
              className="animate-pulse-glow"
            />
            {/* Portal Swirl Ripples */}
            <ellipse cx="82" cy="124" rx="22" ry="54" stroke="#fae8ff" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.55" />
            <ellipse cx="82" cy="124" rx="11" ry="30" stroke="#f472b6" strokeWidth="1.5" opacity="0.7" />
          </svg>
        </div>

        {/* LAYER 2 (z-20): Tilted Criss-Crossing Animated Ribbons Moving In & Out of Portal Window */}
        <div
          className={`absolute ${
            isRight ? 'left-0 right-20 sm:right-28' : 'left-20 sm:left-28 right-0'
          } top-1/2 -translate-y-1/2 z-20 overflow-hidden py-10`}
          style={{
            maskImage: isRight
              ? 'linear-gradient(to left, transparent 0%, black 7%, black 96%, transparent 100%)'
              : 'linear-gradient(to right, transparent 0%, black 7%, black 96%, transparent 100%)',
            WebkitMaskImage: isRight
              ? 'linear-gradient(to left, transparent 0%, black 7%, black 96%, transparent 100%)'
              : 'linear-gradient(to right, transparent 0%, black 7%, black 96%, transparent 100%)',
          }}
        >
          {/* Upper Tilted Ribbon (Moving In / Out) */}
          <div
            className={`transform ${
              isRight ? 'rotate-3' : '-rotate-3'
            } -translate-y-1 mb-2 bg-[#0e091a]/95 border-y border-[#e879f9]/70 py-2.5 shadow-[0_0_25px_rgba(232,121,249,0.28)]`}
          >
            <div className="animate-marquee whitespace-nowrap flex items-center">
              <span className="text-xs sm:text-sm md:text-base font-mono font-semibold text-[#f5f3ff] tracking-wider px-3">
                {ribbonText}
              </span>
              <span className="text-xs sm:text-sm md:text-base font-mono font-semibold text-[#f5f3ff] tracking-wider px-3">
                {ribbonText}
              </span>
            </div>
          </div>

          {/* Lower Tilted Ribbon (Crossing Opposite Angle) */}
          <div
            className={`transform ${
              isRight ? '-rotate-2' : 'rotate-2'
            } translate-y-1 bg-[#130d20]/95 border-y border-[#c770f0]/60 py-2.5 shadow-[0_0_25px_rgba(199,112,240,0.22)]`}
          >
            <div className="animate-marquee-reverse whitespace-nowrap flex items-center">
              <span className="text-xs sm:text-sm md:text-base font-mono font-semibold text-[#e9d5ff] tracking-wider px-3">
                {ribbonText}
              </span>
              <span className="text-xs sm:text-sm md:text-base font-mono font-semibold text-[#e9d5ff] tracking-wider px-3">
                {ribbonText}
              </span>
            </div>
          </div>
        </div>

        {/* LAYER 3 (z-30): Front Obsidian Portal Pillar Edge to Create True 3D Pass-Through Illusion */}
        <div
          className={`absolute ${
            isRight ? 'right-4 sm:right-6 scale-x-[-1]' : 'left-4 sm:left-6'
          } top-1/2 -translate-y-1/2 z-30 pointer-events-none w-12 h-48 sm:w-14 sm:h-60`}
        >
          <svg viewBox="0 0 56 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect x="6" y="20" width="30" height="208" rx="4" fill="#170b2b" stroke="#c770f0" strokeWidth="2.5" />
            <rect x="11" y="34" width="12" height="16" fill="#4c1d95" opacity="0.7" />
            <rect x="15" y="70" width="14" height="18" fill="#581c87" opacity="0.6" />
            <rect x="10" y="114" width="16" height="20" fill="#4c1d95" opacity="0.7" />
            <rect x="14" y="162" width="13" height="22" fill="#6b21a8" opacity="0.6" />
            {/* Inner Neon Pink Highlight Edge */}
            <line x1="36" y1="30" x2="36" y2="216" stroke="#f472b6" strokeWidth="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
