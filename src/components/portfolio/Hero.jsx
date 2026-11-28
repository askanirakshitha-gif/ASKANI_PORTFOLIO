import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './SocialIcons';
import ParticleCanvas from './ParticleCanvas';
import DeveloperIllustration from './DeveloperIllustration';
import { portfolioData } from '../../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const roles = personal.typewriterRoles;

  // Typewriter effect state
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
          setTypingSpeed(50);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(90);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-16 px-6 bg-transparent"
    >
      {/* Dynamic Starfield & Constellation Background */}
      <ParticleCanvas />

      {/* Subtle Ambient Void Cyan & Violet Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-[rgba(13,43,54,0.45)] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-[rgba(36,18,56,0.55)] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Soumyajit-Style Greeting, Name, Typewriter & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Greeting */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-white tracking-wide flex items-center gap-3">
            <span>Hi There!</span>
            <span className="wave-hand" role="img" aria-label="wave">
              👋🏻
            </span>
          </h2>

          {/* Main Name Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide leading-tight">
            <span className="text-white font-normal mr-3">I'M</span>
            <span className="text-[#c770f0] uppercase font-extrabold">
              {personal.name}
            </span>
          </h1>

          {/* Typewriter Subtitle */}
          <div className="min-h-[64px] sm:min-h-[72px] pt-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-mono font-semibold text-[#c770f0] flex flex-wrap items-center">
              <span>{currentText}</span>
              <span className="w-2.5 h-7 bg-[#c770f0] inline-block animate-blink ml-1.5" />
            </h2>
          </div>

          <p className="text-[#b4abcc] text-base md:text-lg max-w-xl leading-relaxed">
            Information Science & Engineering pre-final year student at{' '}
            <span className="text-white font-semibold">
              Acharya Institute of Technology, Bengaluru
            </span>
            . Building clinical AI intake systems, computer vision diagnostics, and decentralized liquidation risk simulations.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#c770f0] text-[#0e091a] font-bold text-sm tracking-wide shadow-lg shadow-[#c770f0]/25 hover:bg-[#d68bf7] hover:shadow-[#c770f0]/45 hover:-translate-y-0.5 transition-all"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={personal.resumeUrl}
              download="Askani_Rakshitha_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#c770f0]/60 text-[#c770f0] font-mono text-sm tracking-wide hover:bg-[#c770f0]/10 hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links Dock */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <span className="text-xs font-mono uppercase text-[#8a7ea6] tracking-widest">
              Connect:
            </span>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-[#07090E]/95 border border-[#22D3EE]/30 text-[#e9d5ff] hover:text-[#22D3EE] hover:border-[#A855F7]/75 shadow-[0_0_16px_rgba(34,211,238,0.12)] hover:shadow-[0_0_22px_rgba(34,211,238,0.32),0_0_28px_rgba(168,85,247,0.3)] hover:-translate-y-1 transition-all"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-[#07090E]/95 border border-[#22D3EE]/30 text-[#e9d5ff] hover:text-[#22D3EE] hover:border-[#A855F7]/75 shadow-[0_0_16px_rgba(34,211,238,0.12)] hover:shadow-[0_0_22px_rgba(34,211,238,0.32),0_0_28px_rgba(168,85,247,0.3)] hover:-translate-y-1 transition-all"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.leetcode}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-[#07090E]/95 border border-[#22D3EE]/30 text-[#e9d5ff] hover:text-[#22D3EE] hover:border-[#A855F7]/75 shadow-[0_0_16px_rgba(34,211,238,0.12)] hover:shadow-[0_0_22px_rgba(34,211,238,0.32),0_0_28px_rgba(168,85,247,0.3)] hover:-translate-y-1 transition-all"
              aria-label="LeetCode Profile"
              title="LeetCode"
            >
              <LeetcodeIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-2.5 rounded-lg bg-[#07090E]/95 border border-[#22D3EE]/30 text-[#e9d5ff] hover:text-[#22D3EE] hover:border-[#A855F7]/75 shadow-[0_0_16px_rgba(34,211,238,0.12)] hover:shadow-[0_0_22px_rgba(34,211,238,0.32),0_0_28px_rgba(168,85,247,0.3)] hover:-translate-y-1 transition-all"
              aria-label="Email Contact"
              title={personal.email}
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={`tel:${personal.phone}`}
              className="p-2.5 rounded-lg bg-[#07090E]/95 border border-[#22D3EE]/30 text-[#e9d5ff] hover:text-[#22D3EE] hover:border-[#A855F7]/75 shadow-[0_0_16px_rgba(34,211,238,0.12)] hover:shadow-[0_0_22px_rgba(34,211,238,0.32),0_0_28px_rgba(168,85,247,0.3)] hover:-translate-y-1 transition-all"
              aria-label="Phone Number"
              title={personal.phone}
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Soumyajit-Style Isometric Developer Illustration */}
        <div className="lg:col-span-5 flex justify-center">
          <DeveloperIllustration />
        </div>
      </div>
    </section>
  );
}
