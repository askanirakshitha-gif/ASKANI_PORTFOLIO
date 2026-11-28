import React from 'react';

export default function ProjectPreviewBanner({ projectId }) {
  switch (projectId) {
    // 1. Cure Blend: 3D Isometric AI Healthcare Diagnostic Visual
    case 'cure-blend':
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#22D3EE]/20">
          {/* Subtle Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.16),rgba(168,85,247,0.12),transparent_70%)] pointer-events-none" />

          {/* Top HUD Tag */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/40">
              CURE BLEND • AI HEALTHCARE
            </span>
            <span className="text-[#A855F7] font-bold">24 CONDITIONS</span>
          </div>

          {/* 3D Levitating Isometric Scene */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="curePad" x1="80" y1="90" x2="240" y2="145" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="holoBeam" x1="160" y1="20" x2="160" y2="110" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Isometric Medical Scanner Base */}
              <polygon points="160,82 248,112 160,144 72,112" fill="url(#curePad)" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.7" />
              <polygon points="72,112 160,144 160,152 72,120" fill="#090d16" />
              <polygon points="248,112 160,144 160,152 248,120" fill="#05070c" />
              <ellipse cx="160" cy="112" rx="44" ry="18" fill="#22D3EE" fillOpacity="0.2" stroke="#22D3EE" strokeWidth="1.8" />

              {/* Holographic Body Scan Cone & Silhouette */}
              <polygon points="132,26 188,26 198,112 122,112" fill="url(#holoBeam)" />
              {/* Stylized Human Holo Scan */}
              <circle cx="160" cy="36" r="7.5" stroke="#22D3EE" strokeWidth="1.8" fill="#22D3EE" fillOpacity="0.2" />
              <path
                d="M148 52 C148 46 172 46 172 52 L175 78 L167 78 L166 104 L161 104 L160 80 L159 104 L154 104 L153 78 L145 78 Z"
                fill="#22D3EE"
                fillOpacity="0.35"
                stroke="#67e8f9"
                strokeWidth="1.5"
              />
              {/* Animated Laser Scan Plane */}
              <ellipse cx="160" cy="64" rx="24" ry="7" stroke="#e879f9" strokeWidth="2" className="animate-holo-scan" />

              {/* Spinning / Pulsing DNA Double Helix (Left) */}
              <g transform="translate(46, 28)">
                <path d="M8 0 C28 16, -6 32, 16 48 C34 62, 0 76, 18 90" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
                <path d="M22 0 C2 16, 36 32, 14 48 C-4 62, 30 76, 12 90" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
                <line x1="9" y1="15" x2="21" y2="15" stroke="#e9d5ff" strokeWidth="1.5" />
                <line x1="8" y1="32" x2="22" y2="32" stroke="#67e8f9" strokeWidth="1.5" />
                <line x1="10" y1="48" x2="20" y2="48" stroke="#e9d5ff" strokeWidth="1.5" />
                <line x1="9" y1="66" x2="21" y2="66" stroke="#67e8f9" strokeWidth="1.5" />
              </g>

              {/* Floating Medicine Capsules */}
              <g transform="translate(24, 110) rotate(-25)">
                <rect x="0" y="0" width="18" height="8" rx="4" fill="#A855F7" />
                <rect x="9" y="0" width="9" height="8" rx="4" fill="#f8fafc" />
              </g>

              {/* SHAP XAI Rotating Probability Rings (Top Right) */}
              <g transform="translate(254, 42)">
                <circle cx="0" cy="0" r="20" stroke="#1e293b" strokeWidth="4" />
                <circle cx="0" cy="0" r="20" stroke="#22D3EE" strokeWidth="4" strokeDasharray="78 48" className="animate-spin-slow" />
                <circle cx="0" cy="0" r="12" stroke="#A855F7" strokeWidth="3" strokeDasharray="40 35" className="animate-pulse" />
                <text x="0" y="3" textAnchor="middle" fill="#22D3EE" fontFamily="monospace" fontSize="8" fontWeight="bold">XAI</text>
              </g>

              {/* Pulsing EKG Waveform HUD Card (Bottom Right) */}
              <g transform="translate(218, 78)">
                <rect x="0" y="0" width="76" height="32" rx="5" fill="#0b1120" stroke="#A855F7" strokeWidth="1.4" strokeOpacity="0.7" />
                <path d="M6 18 H22 L28 9 L35 25 L41 6 L47 22 L52 18 H70" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-300">
            <span className="text-[#22D3EE]">SHAP TreeExplainer</span>
            <span className="text-[#A855F7]">XGBoost Calibrated</span>
          </div>
        </div>
      );

    // 2. Medikiosk: 3D Isometric Clinical Intake Kiosk Visual
    case 'medikiosk':
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#A855F7]/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.18),rgba(34,211,238,0.1),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#A855F7]/15 text-[#e879f9] border border-[#A855F7]/40">
              MEDIKIOSK • OPD TERMINAL
            </span>
            <span className="text-[#22D3EE] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-ping" />
              EN | HI | KN
            </span>
          </div>

          {/* 3D Levitating Isometric Kiosk */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Rippling Multilingual Audio Waves Around Base */}
              <ellipse cx="160" cy="122" rx="95" ry="22" stroke="#A855F7" strokeWidth="1.2" strokeDasharray="6 4" className="animate-pulse" />
              <ellipse cx="160" cy="122" rx="70" ry="15" stroke="#22D3EE" strokeWidth="1.4" opacity="0.8" />
              <ellipse cx="160" cy="122" rx="45" ry="10" stroke="#e879f9" strokeWidth="1.6" />

              {/* Audio Ripple Bars Left & Right */}
              <path d="M48 86 Q60 66 72 86 T96 86" stroke="#22D3EE" strokeWidth="2" className="animate-pulse" />
              <path d="M222 86 Q234 66 246 86 T270 86" stroke="#e879f9" strokeWidth="2" className="animate-pulse" style={{ animationDelay: '0.35s' }} />

              {/* Isometric Kiosk Pedestal & Terminal */}
              <polygon points="134,116 160,104 186,116 160,128" fill="#1e1b4b" stroke="#A855F7" strokeWidth="1.5" />
              <path d="M142 68 L178 68 L178 114 L142 114 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              {/* Glowing Tilted Kiosk Screen */}
              <polygon points="124,22 192,30 184,84 116,74" fill="#0b1120" stroke="#A855F7" strokeWidth="2" />
              <polygon points="129,28 186,35 180,78 123,70" fill="#1e1b4b" />
              {/* Screen UI Lines */}
              <line x1="134" y1="39" x2="174" y2="44" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
              <line x1="133" y1="49" x2="165" y2="53" stroke="#e879f9" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="132" y="57" width="16" height="8" rx="2" fill="#22D3EE" fillOpacity="0.6" />
              <rect x="152" y="59" width="18" height="8" rx="2" fill="#A855F7" fillOpacity="0.7" />

              {/* Biometric Hand Scanner Pad (Bottom Left) */}
              <polygon points="62,115 84,105 106,115 84,125" fill="#0f172a" stroke="#22D3EE" strokeWidth="1.5" />
              <circle cx="84" cy="115" r="5" stroke="#22D3EE" strokeWidth="1.5" className="animate-ping" />

              {/* Floating Emergency Triage Status Badge (Top Right) */}
              <g transform="translate(226, 22)">
                <rect x="0" y="0" width="74" height="28" rx="6" fill="#1f1126" stroke="#f43f5e" strokeWidth="1.5" />
                <rect x="7" y="7" width="14" height="14" rx="3" fill="#f43f5e" />
                <path d="M14 10 V18 M10 14 H18" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
                <text x="26" y="13" fill="#fda4af" fontFamily="monospace" fontSize="7" fontWeight="bold">TRIAGE</text>
                <text x="26" y="22" fill="#ffffff" fontFamily="monospace" fontSize="6.5">PRIORITY</text>
              </g>

              {/* Floating Audio Bubble (Top Left) */}
              <g transform="translate(36, 24)">
                <rect x="0" y="0" width="52" height="24" rx="6" fill="#0f172a" stroke="#22D3EE" strokeWidth="1.5" />
                <path d="M14 16 V8 M21 18 V6 M28 15 V9 M35 17 V7" stroke="#22D3EE" strokeWidth="2.2" strokeLinecap="round" className="animate-pulse" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-300">
            <span className="text-[#e879f9]">Voice & Intake HUD</span>
            <span className="text-[#22D3EE]">ABDM Interoperable</span>
          </div>
        </div>
      );

    // 3. Farm Guard AI: 3D Isometric Agritech Computer-Vision Station
    case 'farm-guard-ai':
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#22D3EE]/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.18),rgba(34,211,238,0.12),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/40">
              FARM GUARD AI • 93.6% ACC
            </span>
            <span className="text-[#22D3EE]">GRAD-CAM JET</span>
          </div>

          {/* 3D Levitating Isometric Agritech Vision Station */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="camCone" x1="160" y1="30" x2="160" y2="112" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
                </linearGradient>
                <radialGradient id="thermalSpot" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Isometric Agritech Vision Bed */}
              <polygon points="160,84 236,112 160,140 84,112" fill="#0f172a" stroke="#34d399" strokeWidth="1.6" />
              <polygon points="84,112 160,140 160,148 84,120" fill="#064e3b" />
              <polygon points="236,112 160,140 160,148 236,120" fill="#022c22" />

              {/* Scanning Beam Cone */}
              <polygon points="132,32 188,32 204,110 116,110" fill="url(#camCone)" />

              {/* Grad-CAM JET Thermal Lens Overhead */}
              <ellipse cx="160" cy="24" rx="28" ry="10" fill="#0f172a" stroke="#22D3EE" strokeWidth="1.8" />
              <ellipse cx="160" cy="24" rx="20" ry="6.5" fill="url(#thermalSpot)" className="animate-pulse" />

              {/* Plant & Thermal Leaf Heatmap */}
              <path d="M160 112 V72" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
              <path d="M160 88 C140 70 122 72 114 82 C126 92 145 94 160 88 Z" fill="#16a34a" stroke="#86efac" strokeWidth="1.4" />
              <path d="M160 82 C180 62 198 64 206 74 C194 86 175 88 160 82 Z" fill="#15803d" stroke="#86efac" strokeWidth="1.4" />
              {/* Grad-CAM Thermal Lesion Overlay */}
              <circle cx="182" cy="76" r="10" fill="url(#thermalSpot)" className="animate-pulse" />
              <circle cx="182" cy="76" r="4" fill="#ef4444" className="animate-ping" />

              {/* Scanning Robotic Camera Arm (Left) */}
              <g transform="translate(56, 26)">
                <path d="M12 68 L12 40 L30 22" stroke="#64748b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="26" y="10" width="24" height="16" rx="3" transform="rotate(20 26 10)" fill="#1e293b" stroke="#22D3EE" strokeWidth="1.5" />
                <circle cx="44" cy="23" r="3.5" fill="#22D3EE" className="animate-pulse" />
              </g>

              {/* Chlorophyll Meters (Bottom Left) */}
              <g transform="translate(36, 98)">
                <rect x="0" y="0" width="46" height="28" rx="4" fill="#090d16" stroke="#10b981" strokeWidth="1.2" />
                <rect x="6" y="7" width="34" height="4" rx="2" fill="#1e293b" />
                <rect x="6" y="7" width="26" height="4" rx="2" fill="#34d399" />
                <rect x="6" y="16" width="34" height="4" rx="2" fill="#1e293b" />
                <rect x="6" y="16" width="18" height="4" rx="2" fill="#22D3EE" />
              </g>

              {/* Hovering Mini Agritech Drone (Right) */}
              <g transform="translate(244, 52)" className="animate-float">
                <ellipse cx="20" cy="14" rx="11" ry="5" fill="#334155" stroke="#22D3EE" strokeWidth="1.5" />
                <line x1="4" y1="8" x2="36" y2="20" stroke="#94a3b8" strokeWidth="2" />
                <line x1="36" y1="8" x2="4" y2="20" stroke="#94a3b8" strokeWidth="2" />
                <ellipse cx="4" cy="8" rx="7" ry="2" stroke="#22D3EE" strokeWidth="1.4" />
                <ellipse cx="36" cy="8" rx="7" ry="2" stroke="#22D3EE" strokeWidth="1.4" />
                <ellipse cx="4" cy="20" rx="7" ry="2" stroke="#34d399" strokeWidth="1.4" />
                <ellipse cx="36" cy="20" rx="7" ry="2" stroke="#34d399" strokeWidth="1.4" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-emerald-200">
            <span>23 Crop Classes • &lt;35ms</span>
            <span className="text-[#22D3EE]">Chlorophyll Gatekeeper</span>
          </div>
        </div>
      );

    // 4. Mind Mesh Nexus AI: 3D Isometric Neural Brain Mesh Visual
    case 'mind-mesh-nexus':
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#A855F7]/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.2),rgba(34,211,238,0.14),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#A855F7]/20 text-[#e879f9] border border-[#A855F7]/40">
              MIND MESH NEXUS • VOICE AI
            </span>
            <span className="text-[#22D3EE]">BHASHINI • 512K RAG</span>
          </div>

          {/* 3D Levitating Neural Brain Mesh */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Isometric Workstation Base Pad */}
              <polygon points="160,86 232,114 160,142 88,114" fill="#0f172a" stroke="#22D3EE" strokeWidth="1.6" />
              <polygon points="88,114 160,142 160,149 88,121" fill="#1e1b4b" />
              <polygon points="232,114 160,142 160,149 232,121" fill="#090d16" />

              {/* Holographic Neural Brain Mesh */}
              <path
                d="M160 22 C136 22 122 36 124 54 C116 62 120 76 134 80 C142 86 156 84 160 80 C164 84 178 86 186 80 C200 76 204 62 196 54 C198 36 184 22 160 22 Z"
                fill="#A855F7"
                fillOpacity="0.24"
                stroke="#22D3EE"
                strokeWidth="1.8"
              />
              {/* Brain Synapses & Mesh Connections */}
              <g stroke="#e879f9" strokeWidth="1.2" opacity="0.8">
                <line x1="140" y1="38" x2="160" y2="52" />
                <line x1="180" y1="38" x2="160" y2="52" />
                <line x1="134" y1="62" x2="160" y2="52" />
                <line x1="186" y1="62" x2="160" y2="52" />
                <line x1="140" y1="38" x2="180" y2="38" />
                <line x1="144" y1="70" x2="176" y2="70" />
              </g>
              <circle cx="160" cy="52" r="4.5" fill="#22D3EE" className="animate-ping" />
              <circle cx="140" cy="38" r="3" fill="#e879f9" />
              <circle cx="180" cy="38" r="3" fill="#22D3EE" />
              <circle cx="134" cy="62" r="3" fill="#22D3EE" />
              <circle cx="186" cy="62" r="3" fill="#e879f9" />

              {/* Pulsing Bhashini Voice Waveform Arcs (Left & Right) */}
              <g stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" className="animate-pulse">
                <path d="M104 42 C96 50 96 62 104 70" />
                <path d="M94 36 C82 48 82 64 94 76" opacity="0.65" />
                <path d="M216 42 C224 50 224 62 216 70" stroke="#e879f9" />
                <path d="M226 36 C238 48 238 64 226 76" stroke="#e879f9" opacity="0.65" />
              </g>

              {/* Floating Knowledge Graph Nodes (Right) */}
              <g transform="translate(248, 60)">
                <line x1="16" y1="0" x2="0" y2="20" stroke="#22D3EE" strokeWidth="1.4" />
                <line x1="16" y1="0" x2="32" y2="20" stroke="#A855F7" strokeWidth="1.4" />
                <line x1="0" y1="20" x2="32" y2="20" stroke="#e879f9" strokeWidth="1.4" />
                <circle cx="16" cy="0" r="4.5" fill="#22D3EE" />
                <circle cx="0" cy="20" r="4.5" fill="#A855F7" />
                <circle cx="32" cy="20" r="4.5" fill="#e879f9" />
              </g>

              {/* Floating Knowledge Card (Left) */}
              <g transform="translate(36, 70)">
                <rect x="0" y="0" width="44" height="28" rx="4" fill="#090d16" stroke="#A855F7" strokeWidth="1.3" />
                <line x1="6" y1="8" x2="38" y2="8" stroke="#22D3EE" strokeWidth="2" />
                <line x1="6" y1="15" x2="30" y2="15" stroke="#e879f9" strokeWidth="1.8" />
                <line x1="6" y1="21" x2="24" y2="21" stroke="#64748b" strokeWidth="1.8" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#d8b4fe]">
            <span className="text-[#22D3EE]">GNN Learner Telemetry</span>
            <span className="text-[#e879f9]">EN • HI • KN</span>
          </div>
        </div>
      );

    // 5. Fullstack Career Roadmap: 3D Isometric Glowing Career Highway Visual
    case 'career-roadmap':
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#A855F7]/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.18),rgba(34,211,238,0.14),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#A855F7]/20 text-[#e879f9] border border-[#A855F7]/40">
              CAREER ROADMAP • AI
            </span>
            <span className="text-amber-300">FASTAPI + STREAMLIT</span>
          </div>

          {/* 3D Levitating Isometric Career Highway */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Glowing Winding Isometric Highway */}
              <path
                d="M24 134 C80 128, 86 98, 134 94 C180 90, 186 58, 236 50 L294 24"
                stroke="#1e1b4b"
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                d="M24 134 C80 128, 86 98, 134 94 C180 90, 186 58, 236 50 L294 24"
                stroke="#A855F7"
                strokeWidth="22"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
              <path
                d="M24 134 C80 128, 86 98, 134 94 C180 90, 186 58, 236 50 L294 24"
                stroke="#22D3EE"
                strokeWidth="2.5"
                strokeDasharray="8 6"
                strokeLinecap="round"
              />

              {/* Milestone Nodes & Flags */}
              {/* Flag 1 */}
              <circle cx="80" cy="112" r="7" fill="#090d16" stroke="#22D3EE" strokeWidth="2" />
              <line x1="80" y1="112" x2="80" y2="80" stroke="#e2e8f0" strokeWidth="2" />
              <polygon points="80,80 100,86 80,93" fill="#22D3EE" />

              {/* Flag 2 */}
              <circle cx="182" cy="72" r="7" fill="#090d16" stroke="#A855F7" strokeWidth="2" />
              <line x1="182" y1="72" x2="182" y2="42" stroke="#e2e8f0" strokeWidth="2" />
              <polygon points="182,42 202,48 182,55" fill="#e879f9" />

              {/* Summit Trophy Pedestal */}
              <g transform="translate(242, 16)">
                <ellipse cx="14" cy="36" rx="14" ry="5" fill="#fbbf24" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="1.4" />
                <path d="M6 12 H22 L19 25 H9 Z" fill="#fbbf24" />
                <rect x="12" y="25" width="4" height="7" fill="#f59e0b" />
                <rect x="8" y="32" width="12" height="3" rx="1" fill="#fde68a" />
                <circle cx="14" cy="18" r="14" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" className="animate-spin-slow" />
              </g>

              {/* Floating Analytics Chart HUD (Top Left) */}
              <g transform="translate(30, 32)">
                <rect x="0" y="0" width="54" height="34" rx="5" fill="#0b1120" stroke="#22D3EE" strokeWidth="1.4" />
                <polyline points="8,24 18,16 28,20 44,8" stroke="#22D3EE" strokeWidth="2" fill="none" />
                <circle cx="44" cy="8" r="2.5" fill="#e879f9" className="animate-ping" />
              </g>

              {/* Floating Bar Telemetry HUD (Bottom Right) */}
              <g transform="translate(226, 94)">
                <rect x="0" y="0" width="56" height="34" rx="5" fill="#0b1120" stroke="#A855F7" strokeWidth="1.4" />
                <rect x="10" y="18" width="6" height="10" fill="#22D3EE" />
                <rect x="20" y="12" width="6" height="16" fill="#A855F7" />
                <rect x="30" y="15" width="6" height="13" fill="#e879f9" />
                <rect x="40" y="8" width="6" height="20" fill="#fbbf24" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-amber-200">
            <span className="text-[#22D3EE]">PostgreSQL / SQLAlchemy</span>
            <span className="text-[#A855F7]">Plotly Analytics</span>
          </div>
        </div>
      );

    // 6. Quiz Website: 3D Isometric Cybersecurity Exam Portal Visual
    case 'quiz-website':
    default:
      return (
        <div className="relative h-52 w-full bg-[#07090E] overflow-hidden flex flex-col justify-between p-3.5 border-b border-[#22D3EE]/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,63,94,0.16),rgba(34,211,238,0.14),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-400/40">
              QUIZ WEBSITE • CYBER PROCTOR
            </span>
            <span className="text-[#22D3EE]">TECH HABBA 2.0</span>
          </div>

          {/* 3D Levitating Isometric Cybersecurity Portal */}
          <div className="relative z-10 flex-1 flex items-center justify-center animate-levitate-3d">
            <svg viewBox="0 0 320 155" className="w-full h-full max-h-[145px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="shieldGlow" x1="160" y1="22" x2="160" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Isometric Security Pedestal */}
              <polygon points="160,82 224,108 160,136 96,108" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="1.6" />
              <ellipse cx="160" cy="108" rx="34" ry="13" fill="#f43f5e" fillOpacity="0.22" stroke="#f43f5e" strokeWidth="1.8" />

              {/* Glowing Cyber Shield + Padlock */}
              <path
                d="M160 22 L192 34 V64 C192 84 178 96 160 104 C142 96 128 84 128 64 V34 Z"
                fill="url(#shieldGlow)"
                fillOpacity="0.3"
                stroke="#22D3EE"
                strokeWidth="2.2"
              />
              {/* Lock inside Shield */}
              <rect x="149" y="54" width="22" height="18" rx="3" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.8" />
              <path d="M154 54 V48 C154 44.5 166 44.5 166 48 V54" stroke="#e2e8f9" strokeWidth="2" />
              <circle cx="160" cy="63" r="2.2" fill="#22D3EE" />

              {/* Digital Timer Display (Top Left) */}
              <g transform="translate(32, 30)">
                <rect x="0" y="0" width="58" height="28" rx="5" fill="#0b1120" stroke="#f43f5e" strokeWidth="1.5" />
                <text x="29" y="18" textAnchor="middle" fill="#fda4af" fontFamily="monospace" fontSize="13" fontWeight="bold" className="animate-pulse">
                  30:00
                </text>
              </g>

              {/* Security Scanner Camera + Laser Beam (Top Right) */}
              <g transform="translate(232, 18)">
                <polygon points="0,32 34,12 48,36" fill="#f43f5e" fillOpacity="0.16" />
                <rect x="28" y="4" width="24" height="12" rx="3" transform="rotate(-20 28 4)" fill="#334155" stroke="#22D3EE" strokeWidth="1.4" />
                <circle cx="30" cy="14" r="2.5" fill="#f43f5e" className="animate-ping" />
              </g>

              {/* 3D Leaderboard Podium (Bottom Right) */}
              <g transform="translate(234, 80)">
                {/* Rank 2 */}
                <rect x="0" y="18" width="16" height="18" fill="#334155" stroke="#22D3EE" strokeWidth="1" />
                <text x="8" y="30" textAnchor="middle" fill="#22D3EE" fontFamily="monospace" fontSize="8" fontWeight="bold">2</text>
                {/* Rank 1 */}
                <rect x="16" y="8" width="18" height="28" fill="#4c1d95" stroke="#fbbf24" strokeWidth="1.2" />
                <text x="25" y="24" textAnchor="middle" fill="#fde68a" fontFamily="monospace" fontSize="9" fontWeight="bold">1</text>
                {/* Rank 3 */}
                <rect x="34" y="22" width="16" height="14" fill="#1e293b" stroke="#A855F7" strokeWidth="1" />
                <text x="42" y="32" textAnchor="middle" fill="#e879f9" fontFamily="monospace" fontSize="8" fontWeight="bold">3</text>
              </g>
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-cyan-200">
            <span className="text-rose-300">Anti-Cheat Telemetry</span>
            <span className="text-[#22D3EE]">Live Leaderboard</span>
          </div>
        </div>
      );
  }
}
