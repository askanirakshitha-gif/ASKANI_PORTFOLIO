import React, { useState } from 'react';
import { ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectPreviewBanner from './ProjectPreviewBanner';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectsGrid() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-12 pb-20 px-6 max-w-6xl mx-auto">
      {/* Section Header (Matches Image 4: "My Recent Works") */}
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

      {/* 3-Column Responsive Grid — Each Card Styled Like Image 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <div
            key={proj.id}
            onClick={() => setSelectedProject(proj)}
            className="group cursor-pointer rounded-xl bg-[#100a1c]/90 border border-[#c770f0]/35 shadow-[0_0_20px_rgba(199,112,240,0.16)] hover:border-[#c770f0]/80 hover:shadow-[0_0_32px_rgba(199,112,240,0.38)] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between p-6"
          >
            <div>
              {/* Sleek Laptop Mockup Frame (Matches Image 4 Chatify Laptop Card) */}
              <div className="mb-6 pt-2 px-2">
                <div className="relative mx-auto w-full">
                  {/* Laptop Display Screen Bezel */}
                  <div className="rounded-t-lg border-[5px] border-[#1f1a2e] bg-[#0a0712] overflow-hidden shadow-xl">
                    {/* Tiny Camera Dot */}
                    <div className="h-2 bg-[#1a1526] flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-slate-500" />
                    </div>
                    <ProjectPreviewBanner projectId={proj.id} />
                  </div>
                  {/* Laptop Base Hinge & Lip */}
                  <div className="relative h-2.5 w-[108%] -ml-[4%] bg-gradient-to-b from-[#475569] to-[#1e293b] rounded-b-lg shadow-md flex items-center justify-center">
                    <div className="w-10 h-1 bg-[#0f172a] rounded-full opacity-70" />
                  </div>
                </div>
              </div>

              {/* Centered Project Title */}
              <h3 className="text-xl font-bold text-[#f5f3ff] text-center mb-3 group-hover:text-[#e0aaff] transition-colors">
                {proj.title}
              </h3>

              {/* Clean Justified Description (Matches Image 4 Typography) */}
              <p className="text-[#d8d0e8] text-xs sm:text-sm font-mono leading-relaxed text-justify mb-5">
                {proj.description}
              </p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-[#171128] border border-[#2d224a] font-mono text-[10px] text-[#c770f0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Dual Action Buttons (GitHub & Demo) */}
            <div
              className="flex items-center justify-center gap-3 pt-2"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#623686] hover:bg-[#c770f0] text-white hover:text-[#0e091a] font-mono text-xs font-semibold transition-all shadow-md"
                aria-label={`GitHub Repository for ${proj.title}`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={proj.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#623686] hover:bg-[#c770f0] text-white hover:text-[#0e091a] font-mono text-xs font-semibold transition-all shadow-md"
                aria-label={`Demo for ${proj.title}`}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Focused Project Modal View (Image 4 Expanded View when a Project is Selected) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#100a1c] border border-[#c770f0]/60 shadow-[0_0_45px_rgba(199,112,240,0.4)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#171128] border border-[#2d224a] text-[#c770f0] hover:text-white transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Laptop Mockup Frame */}
            <div className="mb-6 pt-4 px-2">
              <div className="rounded-t-lg border-[5px] border-[#1f1a2e] bg-[#0a0712] overflow-hidden shadow-xl">
                <div className="h-2 bg-[#1a1526] flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-slate-500" />
                </div>
                <ProjectPreviewBanner projectId={selectedProject.id} />
              </div>
              <div className="relative h-2.5 w-[108%] -ml-[4%] bg-gradient-to-b from-[#475569] to-[#1e293b] rounded-b-lg shadow-md flex items-center justify-center">
                <div className="w-10 h-1 bg-[#0f172a] rounded-full opacity-70" />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-[#f5f3ff] text-center mb-1">
              {selectedProject.title}
            </h3>
            <p className="text-xs font-mono text-[#c770f0] text-center mb-4">
              {selectedProject.subtitle}
            </p>

            <p className="text-[#d8d0e8] text-sm font-mono leading-relaxed text-justify mb-5">
              {selectedProject.description}
            </p>

            {/* Key Technical Highlights */}
            <div className="space-y-2 mb-5 py-3 border-y border-[#2d224a]">
              {selectedProject.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#e9d5ff]">
                  <CheckCircle2 className="w-4 h-4 text-[#c770f0] mt-0.5 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap justify-center gap-1.5 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded bg-[#171128] border border-[#2d224a] font-mono text-xs text-[#c770f0]"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#623686] hover:bg-[#c770f0] text-white hover:text-[#0e091a] font-mono text-sm font-semibold transition-all shadow-md"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#623686] hover:bg-[#c770f0] text-white hover:text-[#0e091a] font-mono text-sm font-semibold transition-all shadow-md"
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
