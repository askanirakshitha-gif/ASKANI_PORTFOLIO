import React from 'react';
import { Award, Trophy, Users, BookMarked, Calendar, CheckCircle, Medal, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function Timeline() {
  const { timeline } = portfolioData;

  const getIcon = (type) => {
    switch (type) {
      case 'leadership':
        return <Users className="w-5 h-5 text-[#c770f0]" />;
      case 'volunteer':
        return <Sparkles className="w-5 h-5 text-[#f472b6]" />;
      case 'hackathons':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 'credentials':
        return <Award className="w-5 h-5 text-[#a855f7]" />;
      default:
        return <BookMarked className="w-5 h-5 text-[#d8b4fe]" />;
    }
  };

  return (
    <section id="leadership" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-12">
        <span className="font-mono text-[#c770f0] text-base md:text-lg">03.</span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f3ff] tracking-tight">
          Leadership, Hackathons & Credentials
        </h2>
        <div className="flex-1 h-px bg-[#2d224a] ml-4 max-w-xs" />
      </div>

      <p className="text-[#b4abcc] text-sm md:text-base max-w-2xl mb-12 -mt-6">
        Student leadership at Tech Habba 2.0 & Acharya Habba / VTU Fest, national hackathon builds, and verified technical certifications.
      </p>

      {/* Timeline Container */}
      <div className="relative border-l-2 border-[#2d224a] ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
        {timeline.map((item, index) => (
          <div key={index} className="relative group">
            {/* Timeline Node Point */}
            <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#0e091a] border-2 border-[#c770f0] flex items-center justify-center shadow-[0_0_12px_rgba(199,112,240,0.55)]">
              <span className="w-2 h-2 rounded-full bg-[#c770f0]" />
            </div>

            {/* Timeline Card */}
            <div className="rounded-2xl bg-[#171128] p-6 border border-[#2d224a] hover:border-[#c770f0]/50 hover:shadow-xl transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#0e091a] border border-[#2d224a]">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#f5f3ff]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-[#c770f0] font-semibold">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0e091a] border border-[#2d224a] text-xs font-mono text-[#b4abcc]">
                  <Calendar className="w-3.5 h-3.5 text-[#c770f0]" />
                  <span>{item.period}</span>
                </div>
              </div>

              {/* Gold Medal Achievement Banner (if present) */}
              {item.achievementHighlight && (
                <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-[#c770f0]/15 to-transparent border border-amber-400/40 flex flex-wrap items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-300">
                    <Medal className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                      Top National Achievement
                    </span>
                    <p className="text-sm font-bold text-[#f5f3ff]">
                      {item.achievementHighlight}
                    </p>
                  </div>
                </div>
              )}

              <p className="text-[#b4abcc] text-sm leading-relaxed mt-3 mb-4">
                {item.description}
              </p>

              {/* Nested Certifications Cards (when item has certifications) */}
              {item.certifications && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
                  {item.certifications.map((cert, cIdx) => (
                    <div
                      key={cIdx}
                      className={`rounded-xl p-4 bg-[#0e091a]/90 border ${
                        cert.achievement
                          ? 'border-amber-400/45 shadow-[0_0_20px_rgba(251,191,36,0.12)]'
                          : 'border-[#2d224a]'
                      } flex flex-col justify-between gap-3`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <h4 className="text-sm font-bold text-[#f5f3ff] leading-snug">
                            {cert.title}
                          </h4>
                        </div>
                        <p className="text-[11px] font-mono text-[#c770f0] font-semibold mb-2">
                          {cert.issuer}
                        </p>

                        {cert.achievement && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-400/15 border border-amber-400/40 text-amber-300 font-mono text-[11px] font-bold mb-2.5">
                            <Medal className="w-3.5 h-3.5" />
                            <span>{cert.achievement}</span>
                          </div>
                        )}

                        <p className="text-xs text-[#b4abcc] leading-relaxed">
                          {cert.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#2d224a]/70">
                        {cert.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-[#171128] border border-[#2d224a] font-mono text-[10px] text-[#e9d5ff]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Event / Competency Badges */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#2d224a]/80">
                {item.badges.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0e091a] border border-[#2d224a] font-mono text-xs text-[#e9d5ff]"
                  >
                    <CheckCircle className="w-3 h-3 text-[#c770f0]" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
