import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, Monitor, Award, FileText, GitBranch, Star } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { personal } = portfolioData;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', icon: Home },
    { label: 'About & Skills', href: '#about', icon: User },
    { label: 'Projects', href: '#projects', icon: Monitor },
    { label: 'Leadership', href: '#leadership', icon: Award },
    { label: 'Resume', href: '#resume', icon: FileText },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || menuOpen
          ? 'bg-[#07090e]/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3.5'
          : 'bg-[#07090e]/50 backdrop-blur-sm border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Clean Brand Logo Mark matching Image 3 "Ar." style */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-1 font-sans font-extrabold text-2xl text-[#c770f0] hover:text-[#e0aaff] transition-colors tracking-tight"
        >
          <span>Ar.</span>
        </a>

        {/* 3-Line Hamburger Pop-up Menu Trigger (Matches Image 3) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-lg text-[#c770f0] hover:text-[#e0aaff] hover:bg-[#171128]/70 transition-colors"
          aria-label="Toggle navigation pop-up menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="w-7 h-7 stroke-[2.5]" />
          ) : (
            <Menu className="w-7 h-7 stroke-[2.5]" />
          )}
        </button>
      </div>

      {/* Centered Pop-up Menu Overlay (Exact Image 3 Layout & Style) */}
      {menuOpen && (
        <div className="bg-[#07090e]/95 backdrop-blur-lg border-b border-white/10 px-6 py-7 shadow-2xl">
          <div className="max-w-xs mx-auto flex flex-col items-center space-y-5">
            {navLinks.map((link) => {
              const IconComp = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-3 text-lg font-mono text-[#f5f3ff] hover:text-[#c770f0] transition-colors py-1 w-full"
                >
                  <IconComp className="w-5 h-5 text-[#e9d5ff]" />
                  <span>{link.label}</span>
                </a>
              );
            })}

            {/* Purple GitHub Fork + Star Pill Button (Matches Image 3) */}
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center gap-2.5 px-6 py-2 rounded-md bg-[#5b21b6]/75 hover:bg-[#c770f0] text-white hover:text-[#0e091a] border border-[#c770f0]/40 transition-all shadow-md"
              aria-label="Star on GitHub"
            >
              <GitBranch className="w-4 h-4" />
              <Star className="w-4 h-4 fill-current" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
