import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { SkillPictureIcon, SkillsDeveloperGraphic } from './SkillLogoIcons';
import TiltBox3D from './TiltBox3D';

export default function SkillMatrix() {
  const { skills } = portfolioData;
  const topGroups = skills.slice(0, 3);
  const bottomGroups = skills.slice(3);

  const renderCategoryCard = (group, gIdx) => (
    <TiltBox3D
      key={group.category}
      maxTilt={7}
      className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
    >
      <div className="relative z-10" style={{ transformStyle: 'preserve-3d' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-widest">
              0{gIdx + 1} // Stack
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[#f5f3ff]">
              {group.category}
            </h3>
          </div>
          <span className="text-xs font-mono text-[#8a7ea6]">
            {group.description}
          </span>
        </div>

        {/* Animated Brand Picture Logos (Zero text clutter; tooltip appears on hover) */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
          {group.items.map((item, iIdx) => (
            <div
              key={`${group.category}-${item.id}`}
              className="group/icon relative flex flex-col items-center cursor-pointer transition-transform duration-300 group-hover:[transform:translateZ(18px)]"
              style={{
                animation: `float 3.8s ease-in-out infinite`,
                animationDelay: `${(gIdx * 0.3 + iIdx * 0.22).toFixed(2)}s`,
              }}
              title={item.name}
              aria-label={item.name}
            >
              {/* Animated Skill Brand Picture Box */}
              <div className="p-2.5 rounded-2xl bg-[#07090E]/95 border border-[#22D3EE]/30 shadow-[0_0_15px_rgba(34,211,238,0.12)] group-hover/icon:border-[#A855F7] group-hover/icon:scale-125 group-hover/icon:-translate-y-2 group-hover/icon:shadow-[0_0_22px_rgba(34,211,238,0.35),0_0_26px_rgba(168,85,247,0.45)] transition-all duration-300">
                <SkillPictureIcon
                  id={item.id}
                  className="w-11 h-11 sm:w-12 sm:h-12"
                />
              </div>

              {/* Floating Animated Tooltip Label on Hover */}
              <div className="pointer-events-none opacity-0 group-hover/icon:opacity-100 -translate-y-1 group-hover/icon:-translate-y-2 transition-all duration-200 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap z-30">
                <span className="px-2.5 py-1 rounded-md bg-[#c770f0] text-[#07090E] font-mono text-[11px] font-bold shadow-lg">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TiltBox3D>
  );

  return (
    <section id="skills" className="py-16 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <h3 className="text-xs font-mono uppercase text-[#c770f0] tracking-[0.25em]">
          What I Work With
        </h3>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f3ff] mt-2">
          Technical Skillset
        </h2>
        <p className="text-[#9c91b8] text-sm mt-2 max-w-xl mx-auto">
          Hover any animated skill emblem to inspect the technology.
        </p>
      </div>

      {/* Top Split: Developer Illustration Left + First 3 Skill Categories Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
        <div className="lg:col-span-5 flex justify-center">
          <SkillsDeveloperGraphic />
        </div>

        <div className="lg:col-span-7 space-y-6">
          {topGroups.map((group, idx) => renderCategoryCard(group, idx))}
        </div>
      </div>

      {/* Bottom 3-Column Row: Database Management, AI & Machine Learning, Tools & Integrations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bottomGroups.map((group, idx) => renderCategoryCard(group, idx + 3))}
      </div>
    </section>
  );
}
