import React from 'react';

export default function DeveloperIllustration() {
  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Ambient Cosmic Purple Glow behind illustration */}
      <div className="absolute inset-8 rounded-full bg-[#c770f0]/15 blur-[75px] pointer-events-none" />

      <svg
        viewBox="0 0 520 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto relative z-10 drop-shadow-[0_20px_35px_rgba(14,9,26,0.7)]"
        aria-label="Developer working at a desk with floating code window"
      >
        <defs>
          <linearGradient id="codePanelGrad" x1="30" y1="60" x2="230" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333ea" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#c770f0" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="deskTopGrad" x1="120" y1="230" x2="400" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b4252" />
            <stop offset="100%" stopColor="#2e3440" />
          </linearGradient>
          <linearGradient id="shirtGrad" x1="250" y1="185" x2="315" y2="265" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c770f0" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
          <linearGradient id="plantLeafGrad" x1="400" y1="300" x2="450" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d8b4fe" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
        </defs>

        {/* Isometric Light Floor Mat / Rug */}
        <polygon
          points="105,340 275,260 415,345 245,425"
          fill="#ece8f6"
          opacity="0.92"
        />

        {/* Subtle Star Specks Around Illustration */}
        <circle cx="52" cy="70" r="1.5" fill="#e9d5ff" opacity="0.7" />
        <circle cx="468" cy="95" r="2" fill="#c770f0" opacity="0.8" />
        <circle cx="430" cy="180" r="1.5" fill="#ffffff" opacity="0.6" />
        <circle cx="65" cy="295" r="1.5" fill="#c770f0" opacity="0.65" />

        {/* Floating Holographic Code Editor Window (Matches Soumyajit Reference) */}
        <g className="animate-float">
          {/* Skewed Isometric Window Container */}
          <polygon
            points="38,118 228,45 228,205 38,278"
            fill="url(#codePanelGrad)"
            stroke="#e9d5ff"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          {/* Top Window Header Bar */}
          <polygon
            points="38,118 228,45 228,67 38,140"
            fill="#581c87"
            fillOpacity="0.7"
          />
          {/* Window Controls Dots */}
          <circle cx="52" cy="124" r="3" fill="#f87171" />
          <circle cx="63" cy="120" r="3" fill="#fbbf24" />
          <circle cx="74" cy="116" r="3" fill="#34d399" />

          {/* Code Syntax Bars inside Floating Window */}
          <g stroke="#f5f3ff" strokeWidth="4" strokeLinecap="round" opacity="0.85">
            <line x1="56" y1="154" x2="108" y2="134" />
            <line x1="118" y1="130" x2="178" y2="107" stroke="#e9d5ff" />
            <line x1="68" y1="170" x2="145" y2="140" />
            <line x1="155" y1="136" x2="205" y2="117" stroke="#fde68a" />
            <line x1="68" y1="186" x2="122" y2="165" stroke="#a5f3fc" />
            <line x1="132" y1="161" x2="188" y2="139" />
            <line x1="56" y1="204" x2="96" y2="188" />
            <line x1="68" y1="220" x2="162" y2="184" stroke="#e9d5ff" />
            <line x1="68" y1="236" x2="140" y2="208" />
            <line x1="56" y1="254" x2="118" y2="230" stroke="#a5f3fc" />
          </g>

          {/* Overlapping Dark </> Badge */}
          <g transform="translate(182, 84) skewY(-20)">
            <rect
              x="0"
              y="0"
              width="58"
              height="40"
              rx="6"
              fill="#1f2937"
              stroke="#c770f0"
              strokeWidth="2"
            />
            <text
              x="29"
              y="26"
              textAnchor="middle"
              fill="#f3e8ff"
              fontFamily="JetBrains Mono, monospace"
              fontSize="16"
              fontWeight="bold"
            >
              &lt;/&gt;
            </text>
          </g>
        </g>

        {/* Desk Back Legs */}
        <rect x="258" y="265" width="9" height="80" fill="#1e293b" />
        <rect x="135" y="295" width="9" height="85" fill="#1e293b" />

        {/* Ergonomic Chair & Developer Character */}
        <g>
          {/* Chair Pedestal & Wheels */}
          <line x1="312" y1="300" x2="312" y2="335" stroke="#1e293b" strokeWidth="7" />
          <path d="M292 342 L312 332 L334 342" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <circle cx="292" cy="345" r="4" fill="#334155" />
          <circle cx="334" cy="345" r="4" fill="#334155" />

          {/* Chair Backrest */}
          <path
            d="M312 182 C342 175 352 215 344 265 C338 292 315 298 298 290 Z"
            fill="#4c1d95"
            stroke="#7c3aed"
            strokeWidth="2"
          />

          {/* Developer Legs & Shoes */}
          <path
            d="M286 270 L255 305 L268 338"
            stroke="#1e1b4b"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M275 276 L246 312 L254 344"
            stroke="#312e81"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="272" cy="342" rx="9" ry="5" fill="#475569" />
          <ellipse cx="256" cy="349" rx="9" ry="5" fill="#334155" />

          {/* Developer Torso (Purple Tee) */}
          <path
            d="M265 202 C275 190 302 192 312 208 L315 268 L262 268 Z"
            fill="url(#shirtGrad)"
          />

          {/* Developer Hair & Head */}
          <path
            d="M272 152 C270 132 308 130 314 152 C320 170 314 192 304 196 C296 184 282 182 272 176 Z"
            fill="#1e1b2e"
          />
          <circle cx="286" cy="166" r="17" fill="#fbcfe8" />
          {/* Stylish Hair Bangs */}
          <path
            d="M270 162 C270 146 296 142 303 156 C294 154 282 156 270 162 Z"
            fill="#1e1b2e"
          />
          {/* Subtle Smile / Focus */}
          <circle cx="279" cy="166" r="1.6" fill="#1e1b2e" />
          <path d="M274 174 Q278 177 282 174" stroke="#be185d" strokeWidth="1.4" strokeLinecap="round" />

          {/* Developer Arms Typing */}
          <path
            d="M272 214 L245 244 L228 242"
            stroke="#fbcfe8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M298 214 L272 248 L248 248"
            stroke="#f9a8d4"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Purple Tee Sleeves */}
          <path d="M272 206 L256 225" stroke="#c770f0" strokeWidth="13" strokeLinecap="round" />
          <path d="M301 208 L286 230" stroke="#a855f7" strokeWidth="13" strokeLinecap="round" />
        </g>

        {/* Sleek Isometric Desk Surface */}
        <g>
          {/* Desk Tabletop */}
          <polygon
            points="126,282 260,218 395,286 261,350"
            fill="url(#deskTopGrad)"
            stroke="#4c566a"
            strokeWidth="1.5"
          />
          {/* Desk Front Bevel */}
          <polygon
            points="126,282 261,350 261,360 126,292"
            fill="#1f2937"
          />
          <polygon
            points="261,350 395,286 395,296 261,360"
            fill="#111827"
          />
          {/* Desk Front Legs */}
          <rect x="256" y="352" width="10" height="72" fill="#1f2937" />
          <rect x="380" y="290" width="10" height="76" fill="#111827" />
          <rect x="132" y="288" width="10" height="76" fill="#1f2937" />
        </g>

        {/* Laptop on Desk */}
        <g>
          {/* Laptop Base */}
          <polygon
            points="210,262 246,245 278,262 242,279"
            fill="#e2e8f0"
          />
          {/* Keyboard dark pad */}
          <polygon
            points="220,262 244,251 266,262 242,273"
            fill="#64748b"
          />
          {/* Laptop Screen Lid */}
          <polygon
            points="210,262 204,225 240,208 246,245"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          {/* Screen Display Glow */}
          <polygon
            points="212,257 207,228 237,214 242,243"
            fill="#1e1b4b"
          />
          <line x1="214" y1="234" x2="232" y2="225" stroke="#c770f0" strokeWidth="2" strokeLinecap="round" />
          <line x1="216" y1="241" x2="235" y2="232" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Spiral Notebook on Desk */}
        <polygon
          points="256,304 282,291 302,302 276,315"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1"
        />
        <line x1="264" y1="305" x2="282" y2="296" stroke="#c770f0" strokeWidth="1.5" />

        {/* Purple Coffee Cup on Desk */}
        <g transform="translate(310, 275)">
          <ellipse cx="10" cy="18" rx="8" ry="4" fill="#7e22ce" />
          <rect x="2" y="4" width="16" height="14" fill="#a855f7" />
          <ellipse cx="10" cy="4" rx="8" ry="4" fill="#f3e8ff" />
          <ellipse cx="10" cy="4" rx="5.5" ry="2.5" fill="#4c1d95" />
          <path d="M18 7 C23 7 23 14 18 14" stroke="#a855f7" strokeWidth="2.5" fill="none" />
        </g>

        {/* Potted Plant Beside Desk (Matches Soumyajit Reference) */}
        <g transform="translate(390, 300)">
          {/* Circular Base Saucer */}
          <ellipse cx="32" cy="86" rx="22" ry="9" fill="#e2e8f0" opacity="0.85" />
          {/* Plant Pot */}
          <path d="M18 58 L22 84 C22 88 42 88 42 84 L46 58 Z" fill="#334155" />
          <ellipse cx="32" cy="58" rx="14" ry="5" fill="#1e293b" />
          {/* Stylized Purple & Violet Leaves */}
          <path d="M32 58 C24 38 12 30 8 18 C20 22 28 36 32 58 Z" fill="url(#plantLeafGrad)" />
          <path d="M32 58 C30 34 32 18 34 6 C42 20 40 38 32 58 Z" fill="#c770f0" />
          <path d="M32 58 C42 40 54 34 60 22 C50 28 42 40 32 58 Z" fill="#a855f7" />
          <path d="M32 58 C18 48 10 48 4 42 C14 42 24 48 32 58 Z" fill="#7e22ce" />
        </g>
      </svg>
    </div>
  );
}
