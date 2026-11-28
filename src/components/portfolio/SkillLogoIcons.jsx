import React from 'react';

export function SkillPictureIcon({ id, className = 'w-12 h-12' }) {
  switch (id) {
    // ========================
    // 1. PROGRAMMING LANGUAGES
    // ========================

    // Java - Official Coffee Cup & Steam
    case 'java':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Steam wisps */}
          <path d="M26 24C23 19 30 15 26 9" stroke="#f87171" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M35 22C32 17 39 14 35 7" stroke="#f87171" strokeWidth="2.8" strokeLinecap="round" />
          {/* Cup body */}
          <path d="M16 28H42V40C42 46.6 36.6 52 30 52H28C21.4 52 16 46.6 16 40V28Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="2.2" />
          {/* Cup handle */}
          <path d="M42 31H47C49.8 31 52 33.2 52 36C52 38.8 49.8 41 47 41H42" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
          {/* Saucer rings */}
          <ellipse cx="30" cy="55" rx="18" ry="3.5" fill="#ea580c" opacity="0.9" />
          <path d="M21 36C24 38 34 38 37 36" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // Python - Official Blue & Yellow Intertwined Snakes
    case 'python':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Blue top snake */}
          <path
            d="M31.8 8C20.5 8 21.2 12.9 21.2 12.9L21.3 18H32V19.6H16.8C16.8 19.6 9.5 18.8 9.5 30.2C9.5 41.6 15.8 41.2 15.8 41.2H19.6V35.8C19.6 35.8 19.4 29.5 25.8 29.5H36.6C36.6 29.5 42.6 29.6 42.6 23.7V13.9C42.6 13.9 43.5 8 31.8 8Z"
            fill="#3776AB"
          />
          <circle cx="26.2" cy="13.2" r="2.1" fill="#ffffff" />
          {/* Yellow bottom snake */}
          <path
            d="M32.2 56C43.5 56 42.8 51.1 42.8 51.1L42.7 46H32V44.4H47.2C47.2 44.4 54.5 45.2 54.5 33.8C54.5 22.4 48.2 22.8 48.2 22.8H44.4V28.2C44.4 28.2 44.6 34.5 38.2 34.5H27.4C27.4 34.5 21.4 34.4 21.4 40.3V50.1C21.4 50.1 20.5 56 32.2 56Z"
            fill="#FFD43B"
          />
          <circle cx="37.8" cy="50.8" r="2.1" fill="#0f172a" />
        </svg>
      );

    // C Language - Classic Blue Hexagon with Bold White C
    case 'c':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="32,6 55,19 55,45 32,58 9,45 9,19" fill="#00599C" />
          <polygon points="32,6 55,19 55,45 32,32" fill="#004482" opacity="0.65" />
          <path
            d="M41.5 24.5C39.2 21.2 35.8 19.5 31.8 19.5C24.8 19.5 19.5 25 19.5 32C19.5 39 24.8 44.5 31.8 44.5C35.8 44.5 39.2 42.8 41.5 39.5"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </svg>
      );

    // JavaScript - Official Yellow Badge with JS
    case 'javascript':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" rx="8" fill="#F7DF1E" />
          <text
            x="49"
            y="50"
            textAnchor="end"
            fill="#111827"
            fontFamily="Plus Jakarta Sans, Arial, sans-serif"
            fontSize="24"
            fontWeight="900"
          >
            JS
          </text>
        </svg>
      );

    // ========================
    // 2. FRONTEND DEVELOPMENT
    // ========================

    // HTML5 - Official Orange Shield
    case 'html5':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 8H54L50 50L32 56L14 50L10 8Z" fill="#E34F26" />
          <path d="M32 12V52.5L46.5 47.5L49.8 12H32Z" fill="#EF652A" />
          <path d="M44 21H21L22 31H42L41 42L32 45L23 42L22.5 36" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // CSS3 - Official Blue Shield
    case 'css3':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 8H54L50 50L32 56L14 50L10 8Z" fill="#1572B6" />
          <path d="M32 12V52.5L46.5 47.5L49.8 12H32Z" fill="#33A9DC" />
          <path d="M21 21H43L41 31H26M41 31L40 42L32 45L24 42L23.5 37" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // React.js - Official Cyan Atomic Orbitals
    case 'react':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="5" fill="#61DAFB" />
          <ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61DAFB" strokeWidth="2.8" />
          <ellipse cx="32" cy="32" rx="25" ry="9.5" transform="rotate(60 32 32)" stroke="#61DAFB" strokeWidth="2.8" />
          <ellipse cx="32" cy="32" rx="25" ry="9.5" transform="rotate(120 32 32)" stroke="#61DAFB" strokeWidth="2.8" />
        </svg>
      );

    // Vite - Official Purple/Blue Triangle + Golden Bolt
    case 'vite':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="viteBg" x1="8" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id="viteBolt" x1="28" y1="6" x2="36" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path d="M56 15L33 56C32.5 56.9 31.2 56.9 30.7 56L8 15C7.4 13.9 8.4 12.6 9.6 12.8L32 16.8L54.4 12.8C55.6 12.6 56.6 13.9 56 15Z" fill="url(#viteBg)" />
          <path d="M40 8L26 10.8L24.5 32.5L32 30.5L29.5 47L44.5 23L35.5 25L40 8Z" fill="url(#viteBolt)" />
        </svg>
      );

    // Tailwind CSS - Official Twin Cyan Waves
    case 'tailwind':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M32 14C24.5 14 19.8 17.8 18 25.3C20.8 21.5 24 20.1 27.7 21C29.8 21.5 31.3 23.1 33 24.8C35.7 27.6 38.9 30.8 45.8 30.8C53.3 30.8 58 27 59.8 19.5C57 23.3 53.8 24.7 50.1 23.8C48 23.3 46.5 21.7 44.8 20C42.1 17.2 38.9 14 32 14ZM18.2 33.2C10.7 33.2 6 37 4.2 44.5C7 40.7 10.2 39.3 13.9 40.2C16 40.7 17.5 42.3 19.2 44C21.9 46.8 25.1 50 32 50C39.5 50 44.2 46.2 46 38.7C43.2 42.5 40 43.9 36.3 43C34.2 42.5 32.7 40.9 31 39.2C28.3 36.4 25.1 33.2 18.2 33.2Z"
            fill="#38BDF8"
          />
        </svg>
      );

    // Responsive UI - Multi-device Desktop + Mobile Frame
    case 'responsive':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="12" width="38" height="28" rx="5" fill="#4c1d95" stroke="#c770f0" strokeWidth="2.5" />
          <path d="M18 46H32M25 40V46" stroke="#c770f0" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="11" y="18" width="16" height="6" rx="2" fill="#f472b6" />
          <rect x="11" y="27" width="24" height="8" rx="2" fill="#38bdf8" opacity="0.85" />
          <rect x="38" y="22" width="20" height="32" rx="5" fill="#0f172a" stroke="#f472b6" strokeWidth="2.5" />
          <rect x="42" y="27" width="12" height="16" rx="2" fill="#c770f0" opacity="0.85" />
          <circle cx="48" cy="48" r="1.8" fill="#f472b6" />
        </svg>
      );

    // ========================
    // 3. BACKEND DEVELOPMENT
    // ========================

    // Node.js - Official Green Hexagon
    case 'nodejs':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="#539E43" />
          <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill="#3C873A" />
          <text x="32" y="38" textAnchor="middle" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="900">
            JS
          </text>
        </svg>
      );

    // Express.js - Sleek Minimalist ex Mark
    case 'express':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#18181b" stroke="#e4e4e7" strokeWidth="2.2" />
          <text x="32" y="39" textAnchor="middle" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="500" letterSpacing="-1">
            ex
          </text>
        </svg>
      );

    // FastAPI - Official Teal Circle + White Bolt
    case 'fastapi':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#009688" />
          <path d="M35 12L19 35H32L29 52L45 29H32L35 12Z" fill="#ffffff" />
        </svg>
      );

    // REST APIs - Connected Bidirectional JSON/HTTP Nodes
    case 'restapi':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="12" width="52" height="40" rx="10" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M16 26H48M42 20L48 26L42 32" stroke="#34d399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 39H16M22 33L16 39L22 45" stroke="#c770f0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="32" y="19" textAnchor="middle" fill="#7dd3fc" fontFamily="monospace" fontSize="8" fontWeight="bold">REST</text>
        </svg>
      );

    // ========================
    // 4. DATABASE MANAGEMENT
    // ========================

    // PostgreSQL - Official Blue Slonik Elephant Emblem
    case 'postgresql':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#336791" />
          {/* Stylized Elephant Silhouette */}
          <path
            d="M21 22C17 22 14 26 15 32C16 37 19 39 22 39V46C22 47.5 23.5 48.5 25 48.5C26.5 48.5 27.5 47 27.5 45.5V40H35.5V46C35.5 47.5 36.8 48.5 38.2 48.5C39.8 48.5 41 47.2 41 45.5V37C44 37 47 34.5 47.5 30C48 24.5 43.5 19 37 19C34.5 19 32.5 20 31.5 21C29.5 19.5 25 22 21 22Z"
            fill="#ffffff"
          />
          {/* Trunk & Eye */}
          <path d="M45 31C48 33 49 38 46 42" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <circle cx="38" cy="25" r="2" fill="#336791" />
        </svg>
      );

    // MongoDB - Official Green Leaf Emblem
    case 'mongodb':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#001E2B" stroke="#00ED64" strokeWidth="2" />
          <path d="M32 10C32 10 21 23 21 35C21 43.5 27.5 49 32 51V55H33V51C37.5 49 43 43.5 43 35C43 23 32 10 32 10Z" fill="#00ED64" />
          <path d="M32 10V51C36.8 49 43 43.5 43 35C43 23 32 10 32 10Z" fill="#13AA52" />
          <line x1="32" y1="22" x2="32" y2="54" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    // Supabase - Official Emerald Split Lightning Bolt
    case 'supabase':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" rx="12" fill="#1C1C1C" stroke="#3ECF8E" strokeWidth="2" />
          <path d="M34 52C32.5 53.9 29.5 52.8 29.5 50.4V34H47.8C50.3 34 51.7 36.9 50.1 38.9L34 52Z" fill="#3ECF8E" />
          <path d="M30 12C31.5 10.1 34.5 11.2 34.5 13.6V30H16.2C13.7 30 12.3 27.1 13.9 25.1L30 12Z" fill="#3ECF8E" opacity="0.8" />
        </svg>
      );

    // SQL - Classic Cyan/Gold Relational Cylinder
    case 'sql':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="32" cy="15" rx="20" ry="7" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.5" />
          <path d="M12 15V49C12 52.9 20.95 56 32 56C43.05 56 52 52.9 52 49V15" fill="#0369a1" stroke="#7dd3fc" strokeWidth="2.5" />
          <path d="M12 27C12 30.9 20.95 34 32 34C43.05 34 52 30.9 52 27" stroke="#7dd3fc" strokeWidth="2" />
          <path d="M12 39C12 42.9 20.95 46 32 46C43.05 46 52 42.9 52 39" stroke="#7dd3fc" strokeWidth="2" />
          <rect x="18" y="27" width="28" height="14" rx="4" fill="#fbbf24" />
          <text x="32" y="37" textAnchor="middle" fill="#0f172a" fontFamily="monospace" fontSize="10.5" fontWeight="bold">SQL</text>
        </svg>
      );

    // ==========================
    // 5. AI & MACHINE LEARNING
    // ==========================

    // Scikit-learn - Official Orange & Blue Intersecting Ellipses
    case 'sklearn':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="36" r="15" fill="#F7931E" opacity="0.92" />
          <circle cx="40" cy="28" r="15" fill="#3499CD" opacity="0.88" />
          <text x="32" y="36" textAnchor="middle" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="900">
            sk
          </text>
        </svg>
      );

    // XGBoost - Boosted Gradient Tree + XG Emblem
    case 'xgboost':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M32 16L20 30M32 16L44 30" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="16" r="4" fill="#38bdf8" />
          <circle cx="20" cy="30" r="3.5" fill="#c770f0" />
          <circle cx="44" cy="30" r="3.5" fill="#34d399" />
          <rect x="14" y="38" width="36" height="13" rx="4" fill="#0284c7" />
          <text x="32" y="47.5" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="9.5" fontWeight="bold">XGBoost</text>
        </svg>
      );

    // SHAP - Official Explainable AI Rainbow Waterfall Bar Logo
    case 'shap':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" rx="12" fill="#18122b" stroke="#f43f5e" strokeWidth="2.2" />
          <rect x="14" y="16" width="22" height="6" rx="2" fill="#ff0051" />
          <rect x="28" y="25" width="22" height="6" rx="2" fill="#008bfb" />
          <rect x="16" y="34" width="18" height="6" rx="2" fill="#a855f7" />
          <text x="32" y="51" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="10" fontWeight="bold">SHAP</text>
        </svg>
      );

    // OCR - Optical Character Scanner over [A]
    case 'ocr':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Scanner Corners */}
          <path d="M12 22V14H20M44 14H52V22M12 42V50H20M44 50H52V42" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="32" y="38" textAnchor="middle" fill="#f5f3ff" fontFamily="monospace" fontSize="22" fontWeight="bold">A</text>
          {/* Laser scan line */}
          <line x1="12" y1="32" x2="52" y2="32" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    // NumPy - Official 3D Blue Cube & N
    case 'numpy':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="32,8 54,19 32,30 10,19" fill="#4DABCF" />
          <polygon points="10,19 32,30 32,54 10,43" fill="#4D77CF" />
          <polygon points="54,19 32,30 32,54 54,43" fill="#2A4C99" />
          <path d="M17 28V42M17 28L26 45M26 31V45" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // ==========================
    // 6. TOOLS & INTEGRATIONS
    // ==========================

    // Git - Official Orange Branch Diamond
    case 'git':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="11" y="11" width="42" height="42" rx="8" transform="rotate(45 32 32)" fill="#F05032" />
          <circle cx="32" cy="21" r="4" fill="#ffffff" />
          <circle cx="32" cy="43" r="4" fill="#ffffff" />
          <circle cx="43" cy="32" r="4" fill="#ffffff" />
          <path d="M25 14L32 21V43M32 21L43 32" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    // GitHub - Official Octocat Mark
    case 'github':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#18181b" stroke="#e9d5ff" strokeWidth="2" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 13C21.5 13 13 21.5 13 32c0 8.4 5.45 15.52 13 18.04.95.17 1.3-.41 1.3-.91 0-.45-.02-1.94-.02-3.52-4.78.88-6.02-1.17-6.4-2.24-.22-.55-1.15-2.24-1.96-2.7-.67-.36-1.62-1.25-.02-1.27 1.5-.03 2.57 1.38 2.93 1.95 1.72 2.89 4.46 2.08 5.56 1.58.17-1.24.67-2.08 1.22-2.56-4.23-.48-8.66-2.12-8.66-9.4 0-2.07.74-3.78 1.96-5.11-.19-.48-.86-2.44.19-5.08 0 0 1.6-.51 5.23 1.95a18.1 18.1 0 0 1 9.52 0c3.63-2.47 5.23-1.95 5.23-1.95 1.05 2.64.38 4.6.19 5.08 1.22 1.33 1.96 3.03 1.96 5.11 0 7.3-4.45 8.92-8.69 9.39.69.59 1.29 1.73 1.29 3.51 0 2.54-.02 4.58-.02 5.21 0 .51.35 1.1 1.31.91C45.55 47.52 51 40.39 51 32 51 21.5 42.5 13 32 13Z"
            fill="#ffffff"
          />
        </svg>
      );

    // VS Code - Official Blue Ribbon
    case 'vscode':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#0f172a" stroke="#007ACC" strokeWidth="2" />
          <path d="M44 12L52 16V48L44 52L18 32L44 12Z" fill="#007ACC" />
          <path d="M12 22L18 18L44 42L52 48L44 52L12 22Z" fill="#0098FF" />
          <path d="M12 42L18 46L44 22L52 16L44 12L12 42Z" fill="#1F9CF0" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="24" fill="#4c1d95" stroke="#c770f0" strokeWidth="2.5" />
        </svg>
      );
  }
}

export function SkillsDeveloperGraphic() {
  return (
    <div className="relative w-full max-w-[360px] mx-auto select-none">
      {/* Ambient glow */}
      <div className="absolute inset-8 rounded-full bg-[#c770f0]/15 blur-[65px] pointer-events-none" />

      <svg
        viewBox="0 0 380 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto relative z-10 drop-shadow-[0_12px_25px_rgba(0,0,0,0.5)]"
        aria-label="Developer illustration with floating React, Python, and AI icons"
      >
        <defs>
          <linearGradient id="shirtPurpleGrad" x1="84" y1="150" x2="188" y2="255" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#4c1d95" />
          </linearGradient>
        </defs>

        {/* Desk line */}
        <rect x="20" y="255" width="240" height="8" rx="4" fill="#2d224a" />
        <rect x="35" y="263" width="210" height="4" rx="2" fill="#171128" />

        {/* Developer Character */}
        <g>
          <path d="M84 180 C84 148 188 148 188 180 L196 255 L76 255 Z" fill="url(#shirtPurpleGrad)" />
          <rect x="124" y="138" width="24" height="24" rx="8" fill="#fbcfe8" />
          <path d="M90 105 C88 65 184 65 182 105 C186 142 174 162 162 164 L110 164 C98 162 86 142 90 105 Z" fill="#18122b" />
          <circle cx="136" cy="108" r="38" fill="#fbcfe8" />
          <path d="M98 102 C100 68 172 68 174 102 C162 85 138 82 118 92 C110 96 102 98 98 102 Z" fill="#1e1b2e" />

          {/* Open Laptop */}
          <rect x="92" y="190" width="88" height="65" rx="8" fill="#e2e8f0" stroke="#c770f0" strokeWidth="2.5" />
          <rect x="116" y="205" width="40" height="34" rx="7" fill="#6b21a8" />
          <text x="136" y="227" textAnchor="middle" fill="#f3e8ff" fontFamily="JetBrains Mono, monospace" fontSize="15" fontWeight="bold">
            &lt;/&gt;
          </text>
          <circle cx="96" cy="254" r="9" fill="#fbcfe8" />
          <circle cx="176" cy="254" r="9" fill="#fbcfe8" />
        </g>

        {/* Floating React Atom Badge */}
        <g className="animate-float" style={{ animationDuration: '3.6s' }}>
          <rect x="242" y="42" width="76" height="76" rx="16" fill="#07090E" stroke="#22D3EE" strokeWidth="2" />
          <circle cx="280" cy="80" r="4.5" fill="#61DAFB" />
          <ellipse cx="280" cy="80" rx="22" ry="8.5" stroke="#61DAFB" strokeWidth="2.2" />
          <ellipse cx="280" cy="80" rx="22" ry="8.5" transform="rotate(60 280 80)" stroke="#61DAFB" strokeWidth="2.2" />
          <ellipse cx="280" cy="80" rx="22" ry="8.5" transform="rotate(120 280 80)" stroke="#61DAFB" strokeWidth="2.2" />
        </g>

        {/* Floating FastAPI / Python Badge */}
        <g className="animate-float" style={{ animationDelay: '0.9s', animationDuration: '4.2s' }}>
          <rect x="278" y="156" width="76" height="76" rx="16" fill="#07090E" stroke="#A855F7" strokeWidth="2" />
          <circle cx="316" cy="194" r="22" fill="#009688" />
          <path d="M319 178L307 195H316L314 210L326 193H317L319 178Z" fill="#ffffff" />
        </g>

        {/* Floating JS Badge */}
        <g className="animate-float" style={{ animationDelay: '1.5s', animationDuration: '3.2s' }}>
          <rect x="220" y="138" width="46" height="46" rx="12" fill="#F7DF1E" stroke="#ffffff" strokeWidth="1.5" />
          <text x="258" y="177" textAnchor="end" fill="#111827" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="900">
            JS
          </text>
        </g>
      </svg>
    </div>
  );
}
