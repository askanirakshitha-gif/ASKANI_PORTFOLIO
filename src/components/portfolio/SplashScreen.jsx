import React, { useState, useEffect } from 'react';

export default function SplashScreen({ onComplete }) {
  const [isFading, setIsFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 60);

    const exitTimer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 700);
    }, 2400);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 300);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090e] transition-all duration-700 select-none cursor-pointer ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 12% 18%, rgba(13, 43, 54, 0.75) 0%, transparent 42%), radial-gradient(circle at 85% 65%, rgba(36, 18, 56, 0.85) 0%, transparent 50%), radial-gradient(circle at 15% 88%, rgba(13, 43, 54, 0.5) 0%, transparent 40%)',
      }}
    >
      {/* Background ambient cosmic purple radial glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#c770f0]/15 blur-[130px] pointer-events-none animate-pulse" />

      <div className="relative flex flex-col items-center z-10 px-6">
        {/* Sleek Custom Geometric AR Monogram (Exact same draw-in style effects, themed in cosmic purple) */}
        <div className="relative w-36 h-36 md:w-44 md:h-44 flex items-center justify-center">
          <svg
            className="w-full h-full glow-purple-filter drop-shadow-[0_0_25px_rgba(199,112,240,0.55)]"
            viewBox="0 0 140 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Geometric Hexagonal Framing */}
            <polygon
              points="70,8 130,42 130,98 70,132 10,98 10,42"
              stroke="#c770f0"
              strokeWidth="2.5"
              strokeLinejoin="round"
              className="svg-draw-path"
              style={{ animationDuration: '1.8s' }}
            />

            {/* Inner Corner Accent Nodes */}
            <circle cx="70" cy="8" r="2.5" fill="#c770f0" />
            <circle cx="130" cy="42" r="2.5" fill="#c770f0" />
            <circle cx="130" cy="98" r="2.5" fill="#c770f0" />
            <circle cx="70" cy="132" r="2.5" fill="#c770f0" />
            <circle cx="10" cy="98" r="2.5" fill="#c770f0" />
            <circle cx="10" cy="42" r="2.5" fill="#c770f0" />

            {/* Stylized 'A' letterform geometry */}
            <path
              d="M44 98L70 34L96 98"
              stroke="#c770f0"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="svg-draw-path"
              style={{ animationDelay: '0.25s', animationDuration: '1.6s' }}
            />
            {/* 'A' Crossbar */}
            <path
              d="M54 76H86"
              stroke="#c770f0"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="svg-draw-path"
              style={{ animationDelay: '0.45s', animationDuration: '1.2s' }}
            />

            {/* Stylized 'R' letterform geometry */}
            <path
              d="M70 50H92C99 50 104 55 104 62C104 69 99 74 92 74H70V98"
              stroke="#a855f7"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="svg-draw-path"
              style={{ animationDelay: '0.6s', animationDuration: '1.5s' }}
            />
            {/* 'R' Leg */}
            <path
              d="M86 74L102 98"
              stroke="#a855f7"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="svg-draw-path"
              style={{ animationDelay: '0.8s', animationDuration: '1.2s' }}
            />
          </svg>
        </div>

        {/* Tracked-out Name Typography */}
        <div className="mt-8 text-center space-y-2">
          <h1
            className="text-base sm:text-lg md:text-xl font-mono font-bold tracking-[0.38em] text-[#f5f3ff] uppercase transition-all duration-1000 transform"
            style={{
              textShadow: '0 0 20px rgba(199, 112, 240, 0.45)',
            }}
          >
            Askani Rakshitha
          </h1>
          <p className="text-xs font-mono tracking-[0.25em] text-[#c770f0] uppercase opacity-90">
            Information Science & Engineering
          </p>
        </div>

        {/* Telemetry Progress Bar */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="w-48 h-1 bg-[#1f1735] rounded-full overflow-hidden border border-[#2d224a]">
            <div
              className="h-full bg-gradient-to-r from-[#c770f0] to-[#a855f7] transition-all duration-150 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between w-48 text-[10px] font-mono text-[#8a7ea6]">
            <span>CORE_LOAD</span>
            <span className="text-[#c770f0]">{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-8 text-[11px] font-mono text-[#8a7ea6] hover:text-[#c770f0] tracking-widest uppercase transition-colors"
        >
          [ Click anywhere to enter ]
        </button>
      </div>
    </div>
  );
}
