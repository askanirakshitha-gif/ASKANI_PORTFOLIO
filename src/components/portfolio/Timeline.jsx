import React from 'react';
import { Award, Trophy, Users, BookMarked, Calendar, CheckCircle, Medal, Sparkles } from 'lucide-react';
import TiltBox3D from './TiltBox3D';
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
          <div key={index} className="relative">
            {/* Timeline Node Point */}
            <div className="absolute -left-[35px] md:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-[#07090E] border-2 border-[#22D3EE] flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.55)]">
              <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
            </div>

            {/* Timeline Card with 3D Effect */}
            <TiltBox3D maxTilt={4} className="rounded-2xl p-6">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#111622] border border-[#22D3EE]/25">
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

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111622] border border-[#22D3EE]/25 text-xs font-mono text-[#b4abcc]">
                    <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Gold Medal Achievement Banner (if present) */}
                {item.achievementHighlight && (
                  <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-[#A855F7]/15 to-transparent border border-amber-400/40 flex flex-wrap items-center gap-3">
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

                {/* Nested Certifications Cards */}
                {item.certifications && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
                    {item.certifications.map((cert, cIdx) => (
                      <TiltBox3D
                        key={cIdx}
                        maxTilt={8}
                        borderClass={
                          cert.achievement
                            ? 'border-amber-400/45 hover:border-amber-300/80'
                            : 'border-[#22D3EE]/30 hover:border-[#A855F7]/75'
                        }
                        className="rounded-xl p-4 flex flex-col justify-between gap-3"
                      >
                        <div className="relative z-10">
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

                        <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                          {cert.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded bg-[#111622] border border-[#22D3EE]/25 font-mono text-[10px] text-[#22D3EE]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </TiltBox3D>
                    ))}
                  </div>
                )}

                {/* Event / Competency Badges */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  {item.badges.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#111622] border border-[#22D3EE]/25 font-mono text-xs text-[#e9d5ff]"
                    >
                      <CheckCircle className="w-3 h-3 text-[#22D3EE]" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              </div>
            </TiltBox3D>
          </div>
        ))}
      </div>
    </section>
  );
}
