import React from 'react';

export default function ProjectPreviewBanner({ projectId }) {
  switch (projectId) {
    // 1. Cure Blend: XGBoost + SHAP Medical Decision Support Preview
    case 'cure-blend':
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#0f172a] via-[#132a24] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              CUREBLEND • SHAP XAI
            </span>
            <span className="text-rose-400 font-bold">24 CONDITIONS</span>
          </div>
          {/* SHAP Waterfall Feature Contribution Bars */}
          <div className="space-y-1.5 my-1 px-2">
            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-300">
              <span className="w-16 truncate">Symptoms</span>
              <div className="h-2 rounded bg-gradient-to-r from-[#ff0051] to-[#c770f0] w-32 animate-pulse" />
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-300">
              <span className="w-16 truncate">Severity</span>
              <div className="h-2 rounded bg-gradient-to-r from-[#38bdf8] to-[#34d399] w-24 animate-pulse" style={{ animationDelay: '0.3s' }} />
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-300">
              <span className="w-16 truncate">Safety Rule</span>
              <div className="h-2 rounded bg-amber-400 w-16 animate-pulse" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-emerald-200">
            <span>XGBoost Calibrated</span>
            <span className="text-[#c770f0]">Dual Remedies</span>
          </div>
        </div>
      );

    // 2. Medikiosk: Patient Case-Taking & Clinical Triage Kiosk Preview
    case 'medikiosk':
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#062822] via-[#0e1b2a] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
              OPD KIOSK • CASE TAKING
            </span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              EN | HI | KN
            </span>
          </div>
          {/* Animated ECG Pulse Line */}
          <svg viewBox="0 0 280 54" className="w-full h-14 overflow-visible">
            <path
              d="M0 32 H65 L78 14 L92 48 L104 8 L118 42 L130 32 H280"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-pulse"
            />
            <circle cx="104" cy="8" r="3.5" fill="#6ee7b7" className="animate-ping" />
          </svg>
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
            <span>Triage: Priority Care</span>
            <span className="text-teal-300">ABDM Compatible</span>
          </div>
        </div>
      );

    // 3. Farm Guard AI: MobileNetV3 Crop Disease + Grad-CAM Heatmap Preview
    case 'farm-guard-ai':
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#052e16] via-[#0e1e18] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-300 border border-green-500/30">
              FARM GUARD AI • 93.6% ACC
            </span>
            <span className="text-emerald-300">GRAD-CAM JET</span>
          </div>
          {/* Leaf + Thermal Heatmap Overlay Graphic */}
          <div className="flex items-center justify-center gap-4 my-1">
            <svg viewBox="0 0 64 50" className="w-16 h-12">
              <path
                d="M12 42 C14 16 32 6 52 8 C50 28 38 42 12 42 Z"
                fill="#166534"
                stroke="#4ade80"
                strokeWidth="2"
              />
              <path d="M12 42 L42 16" stroke="#86efac" strokeWidth="1.5" />
              <circle cx="34" cy="24" r="7" fill="#ef4444" opacity="0.65" className="animate-ping" />
              <circle cx="34" cy="24" r="5" fill="#f59e0b" opacity="0.85" />
            </svg>
            <div className="text-[10px] font-mono space-y-1 text-emerald-200">
              <div className="px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/30">23 Crop Classes</div>
              <div className="px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/30">&lt;35ms CPU</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-green-200">
            <span>MobileNetV3-Large</span>
            <span className="text-emerald-400">3-Tier Gatekeeper</span>
          </div>
        </div>
      );

    // 4. Mind Mesh Nexus AI: Voice Waveform + Bhashini Indic Agentic Co-Pilot
    case 'mind-mesh-nexus':
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#2e1065] via-[#1b1138] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-[#c770f0]/20 text-[#e9d5ff] border border-[#c770f0]/40">
              MINDMESH NEXUS • VOICE AI
            </span>
            <span className="text-[#f472b6]">BHASHINI ASR/TTS</span>
          </div>
          {/* Live Voice Waveform Bars */}
          <div className="flex items-center justify-center gap-1.5 h-12">
            <div className="w-1.5 bg-[#c770f0] rounded-full h-4 animate-pulse" />
            <div className="w-1.5 bg-[#f472b6] rounded-full h-8 animate-pulse" style={{ animationDelay: '0.15s' }} />
            <div className="w-1.5 bg-[#38bdf8] rounded-full h-11 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <div className="w-1.5 bg-[#c770f0] rounded-full h-6 animate-pulse" style={{ animationDelay: '0.45s' }} />
            <div className="w-1.5 bg-[#a855f7] rounded-full h-12 animate-pulse" style={{ animationDelay: '0.6s' }} />
            <div className="w-1.5 bg-[#f472b6] rounded-full h-7 animate-pulse" style={{ animationDelay: '0.75s' }} />
            <div className="w-1.5 bg-[#38bdf8] rounded-full h-5 animate-pulse" style={{ animationDelay: '0.9s' }} />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#d8b4fe]">
            <span>512K Curriculum RAG</span>
            <span className="text-[#c770f0]">EN • HI • KN</span>
          </div>
        </div>
      );

    // 5. Fullstack Career Roadmap: FastAPI + Streamlit Milestone Graph Preview
    case 'career-roadmap':
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#271705] via-[#1c1326] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              CAREER ROADMAP • AI
            </span>
            <span className="text-amber-300">FASTAPI + STREAMLIT</span>
          </div>
          {/* Milestone Timeline Path */}
          <svg viewBox="0 0 240 60" className="w-full h-14">
            <path d="M25 40 Q80 12 120 32 T215 20" stroke="#fbbf24" strokeWidth="2.5" fill="none" strokeDasharray="5 3" />
            <circle cx="25" cy="40" r="6" fill="#34d399" />
            <circle cx="95" cy="24" r="6" fill="#c770f0" className="animate-pulse" />
            <circle cx="155" cy="34" r="6" fill="#38bdf8" />
            <circle cx="215" cy="20" r="6" fill="#fbbf24" className="animate-ping" />
            <circle cx="215" cy="20" r="5" fill="#fbbf24" />
          </svg>
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-200">
            <span>PostgreSQL / SQLite</span>
            <span className="text-[#c770f0]">Plotly Analytics</span>
          </div>
        </div>
      );

    // 6. Quiz Website: National-Level Cybersecurity & IT Quiz Proctored Portal
    case 'quiz-website':
    default:
      return (
        <div className="relative h-40 w-full bg-gradient-to-br from-[#082f49] via-[#0f172a] to-[#171128] overflow-hidden p-4 flex flex-col justify-between border-b border-[#2d224a]">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              TECH HABBA 2.0 • PROCTORED
            </span>
            <span className="text-rose-400 font-bold">30:00 TIMER</span>
          </div>
          {/* Question Status Palette Grid */}
          <div className="grid grid-cols-5 gap-1.5 max-w-[175px] mx-auto my-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <div
                key={num}
                className={`h-5 rounded text-[9px] font-mono font-bold flex items-center justify-center ${
                  num <= 4
                    ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                    : num === 5
                    ? 'bg-[#c770f0]/40 text-white border border-[#c770f0] animate-pulse'
                    : 'bg-slate-800/80 text-slate-400 border border-slate-700'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-cyan-200">
            <span>Anti-Cheat & Fullscreen</span>
            <span className="text-emerald-300">Live Leaderboard</span>
          </div>
        </div>
      );
  }
}
