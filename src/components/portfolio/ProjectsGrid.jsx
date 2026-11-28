import React, { useState } from 'react';
import { ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectPreviewBanner from './ProjectPreviewBanner';
import TiltBox3D from './TiltBox3D';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectsGrid() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-12 pb-20 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="relative text-center max-w-2xl mx-auto mb-14 py-6">
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5f3ff] tracking-tight mb-3">
            My Recent <span className="text-[#c770f0]">Works</span>
          </h2>
          <p className="text-[#b4abcc] text-sm sm:text-base font-mono leading-relaxed">
            Here are a few projects I&apos;ve worked on recently.
          </p>
        </div>
      </div>

      {/* 3-Column Responsive Grid with 3D Interactive Tilt Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <TiltBox3D
            key={proj.id}
            maxTilt={8}
            onClick={() => setSelectedProject(proj)}
            className="cursor-pointer rounded-2xl flex flex-col justify-between p-5"
          >
            <div className="relative z-10" style={{ transformStyle: 'preserve-3d' }}>
              {/* 3D Cyberpunk Visual Viewport */}
              <div className="mb-5 rounded-xl overflow-hidden border border-[#22D3EE]/25 shadow-xl bg-[#07090E] transition-transform duration-300 group-hover:[transform:translateZ(24px)]">
                <ProjectPreviewBanner projectId={proj.id} />
              </div>

              {/* Centered Project Title */}
              <h3 className="text-xl font-bold text-[#f5f3ff] text-center mb-3 group-hover:text-[#22D3EE] transition-colors">
                {proj.title}
              </h3>

              {/* Clean Justified Description */}
              <p className="text-[#d8d0e8] text-xs sm:text-sm font-mono leading-relaxed text-justify mb-5">
                {proj.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-[#111622] border border-[#22D3EE]/25 font-mono text-[10px] text-[#22D3EE]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Dual Action Buttons (GitHub & Demo) */}
            <div
              className="relative z-10 flex items-center justify-center gap-3 pt-2"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#623686] hover:bg-[#A855F7] text-white font-mono text-xs font-semibold transition-all shadow-md"
                aria-label={`GitHub Repository for ${proj.title}`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={proj.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#623686] hover:bg-[#22D3EE] hover:text-[#07090E] text-white font-mono text-xs font-semibold transition-all shadow-md"
                aria-label={`Demo for ${proj.title}`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </a>
            </div>
          </TiltBox3D>
        ))}
      </div>

      {/* Focused Project Modal View when a Project is Selected */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#07090E] border border-[#22D3EE]/50 shadow-[0_0_45px_rgba(168,85,247,0.4)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 p-1.5 rounded-lg bg-[#111622] border border-[#22D3EE]/30 text-[#22D3EE] hover:text-white transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 rounded-xl overflow-hidden border border-[#22D3EE]/30 shadow-xl">
              <ProjectPreviewBanner projectId={selectedProject.id} />
            </div>

            <h3 className="text-2xl font-bold text-[#f5f3ff] text-center mb-1">
              {selectedProject.title}
            </h3>
            <p className="text-xs font-mono text-[#22D3EE] text-center mb-4">
              {selectedProject.subtitle}
            </p>

            <p className="text-[#d8d0e8] text-sm font-mono leading-relaxed text-justify mb-5">
              {selectedProject.description}
            </p>

            {/* Key Technical Highlights */}
            <div className="space-y-2 mb-5 py-3 border-y border-white/10">
              {selectedProject.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#e9d5ff]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] mt-0.5 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap justify-center gap-1.5 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-[#111622] border border-[#22D3EE]/25 font-mono text-xs text-[#22D3EE]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Dual Action Buttons */}
            <div className="flex items-center justify-center gap-4">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#623686] hover:bg-[#A855F7] text-white font-mono text-sm font-semibold transition-all shadow-md"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#623686] hover:bg-[#22D3EE] hover:text-[#07090E] text-white font-mono text-sm font-semibold transition-all shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
