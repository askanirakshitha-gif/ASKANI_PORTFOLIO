import React, { useState } from 'react';
import { Download, FileText, Check, GraduationCap, Award, Briefcase } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ResumeSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="resume" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-12">
        <span className="font-mono text-[#c770f0] text-base md:text-lg">04.</span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f3ff] tracking-tight">
          Curriculum Vitae & Resume
        </h2>
        <div className="flex-1 h-px bg-[#2d224a] ml-4 max-w-xs" />
      </div>

      <div className="rounded-2xl bg-[#171128] border border-[#2d224a] p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#c770f0]/12 blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e091a] border border-[#c770f0]/30 text-[#e9d5ff] font-mono text-xs">
              <FileText className="w-3.5 h-3.5 text-[#c770f0]" />
              <span>Resume Snapshot — Updated 2026</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#f5f3ff]">
              {personal.name}
            </h3>
            <p className="text-sm font-mono text-[#c770f0] font-semibold">
              B.E. Information Science and Engineering | Acharya Institute of Technology
            </p>

            <p className="text-[#b4abcc] text-sm leading-relaxed max-w-2xl">
              Specialized in clinical triage workflows, computer vision forensic pipelines, and decentralized finance liquidation risk engines. NPTEL Gold Medalist in Java (91 percentile), Oracle Generative AI certified, and GATE 2027 (CS & IT) aspirant.
            </p>

            {/* Resume Summary Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              <div className="p-3 rounded-xl bg-[#0e091a] border border-[#2d224a]">
                <GraduationCap className="w-4 h-4 text-[#c770f0] mb-1" />
                <h4 className="text-xs font-mono text-[#8a7ea6] uppercase">Degree & Honor</h4>
                <p className="text-xs font-semibold text-[#f5f3ff] mt-0.5">B.E. ISE • NPTEL Gold (91%ile)</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0e091a] border border-[#2d224a]">
                <Briefcase className="w-4 h-4 text-[#a855f7] mb-1" />
                <h4 className="text-xs font-mono text-[#8a7ea6] uppercase">Featured Systems</h4>
                <p className="text-xs font-semibold text-[#f5f3ff] mt-0.5">Cure Blend, Farm Guard AI, Mind Mesh</p>
              </div>

              <div className="p-3 rounded-xl bg-[#0e091a] border border-[#2d224a]">
                <Award className="w-4 h-4 text-[#d8b4fe] mb-1" />
                <h4 className="text-xs font-mono text-[#8a7ea6] uppercase">Leadership</h4>
                <p className="text-xs font-semibold text-[#f5f3ff] mt-0.5">Tech Habba 2.0 Core Organizer</p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            {/* Download Button */}
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                alert(`Resume download requested for ${personal.name}. Please connect via email at ${personal.email} for the latest full PDF!`);
              }}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#c770f0] text-[#0e091a] font-bold text-sm tracking-wide shadow-lg shadow-[#c770f0]/25 hover:bg-[#d68bf7] hover:shadow-[#c770f0]/40 hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Resume</span>
            </a>

            {/* Quick Copy Contact */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0e091a] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0]/50 font-mono text-xs transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Email Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <span>Copy Direct Email</span>
                  <span className="text-[#c770f0] opacity-85">({personal.email})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
