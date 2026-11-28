import React from 'react';
import { Mail, ArrowUp, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './SocialIcons';
import { portfolioData } from '../../data/portfolioData';

export default function ContactFooter() {
  const { personal } = portfolioData;
  const currentYear = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#130d20] border-t border-[#2d224a]/80 pt-16 pb-12 px-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Brand Monogram */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[#0e091a] border border-[#c770f0]/45 flex items-center justify-center font-mono font-bold text-[#c770f0] text-lg shadow-[0_0_15px_rgba(199,112,240,0.3)]">
            AR
          </div>
          <h3 className="text-lg font-bold text-[#f5f3ff]">Askani Rakshitha</h3>
          <p className="text-xs font-mono text-[#9c91b8] max-w-md">
            Information Science & Engineering pre-final year student at Acharya Institute of Technology, Bengaluru.
          </p>
        </div>

        {/* Social Connects */}
        <div className="flex flex-wrap justify-center items-center gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-[#171128] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0] hover:-translate-y-1 transition-all"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-[#171128] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0] hover:-translate-y-1 transition-all"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href={personal.leetcode}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-[#171128] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0] hover:-translate-y-1 transition-all"
            aria-label="LeetCode Profile"
            title="LeetCode"
          >
            <LeetcodeIcon className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="p-3 rounded-xl bg-[#171128] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0] hover:-translate-y-1 transition-all"
            aria-label="Email Address"
            title={personal.email}
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={`tel:${personal.phone}`}
            className="p-3 rounded-xl bg-[#171128] border border-[#2d224a] text-[#e9d5ff] hover:text-[#c770f0] hover:border-[#c770f0] hover:-translate-y-1 transition-all"
            aria-label="Phone Number"
            title={personal.phone}
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* Direct Contact Details */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-mono">
          <a
            href={`mailto:${personal.email}`}
            className="text-[#c770f0] hover:text-[#e0aaff] underline decoration-[#c770f0]/40 underline-offset-4 transition-colors"
          >
            {personal.email}
          </a>
          <span className="text-[#4a3b6e]">•</span>
          <a
            href={`tel:${personal.phone}`}
            className="text-[#c770f0] hover:text-[#e0aaff] underline decoration-[#c770f0]/40 underline-offset-4 transition-colors"
          >
            {personal.phone}
          </a>
        </div>

        {/* Back to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0e091a] border border-[#2d224a] text-xs font-mono text-[#b4abcc] hover:text-[#c770f0] hover:border-[#c770f0] transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to Top</span>
        </button>

        {/* Copyright */}
        <div className="pt-6 border-t border-[#2d224a]/80 w-full flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#8a7ea6] gap-2">
          <span>Designed & Built with React & Tailwind CSS</span>
          <span>© {currentYear} Askani Rakshitha. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
