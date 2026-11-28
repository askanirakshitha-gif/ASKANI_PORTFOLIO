import React, { useState } from 'react';
import SplashScreen from '../components/portfolio/SplashScreen';
import Navbar from '../components/portfolio/Navbar';
import Hero from '../components/portfolio/Hero';
import About from '../components/portfolio/About';
import SkillMatrix from '../components/portfolio/SkillMatrix';
import PortalSkillsBanner from '../components/portfolio/PortalSkillsBanner';
import ProjectsGrid from '../components/portfolio/ProjectsGrid';
import Timeline from '../components/portfolio/Timeline';
import ResumeSection from '../components/portfolio/ResumeSection';
import ContactFooter from '../components/portfolio/ContactFooter';
import { portfolioData } from '../data/portfolioData';

export default function Portfolio() {
  const [splashFinished, setSplashFinished] = useState(false);
  const projectTitles = portfolioData.projects.map((p) => p.title);

  return (
    <div className="min-h-screen bg-transparent text-[#f8fafc] font-sans selection:bg-[#c770f0]/30 selection:text-[#e9d5ff] antialiased relative">
      {/* 1. Animated Preloader / Splash Screen */}
      {!splashFinished && (
        <SplashScreen onComplete={() => setSplashFinished(true)} />
      )}

      {/* 2. Main Portfolio Application */}
      <div
        className={`transition-opacity duration-1000 ${
          splashFinished ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Sticky Glassmorphic Navigation Bar */}
        <Navbar />

        {/* Main Content Sections */}
        <main>
          {/* Main Hero Section with Starfield/Constellation Background, Soumyajit-style Layout & Typewriter */}
          <Hero />

          {/* About & Academic Background */}
          <About />

          {/* Technical Skillset Matrix (Animated Pictures) */}
          <SkillMatrix />

          {/* Left-Side Glowing Pink Portal Window + Moving Skill Ribbons */}
          <PortalSkillsBanner side="left" items={portfolioData.marqueeSkills} />

          {/* 3-Column Featured Projects Grid ("My Recent Works") */}
          <ProjectsGrid />

          {/* Right-Side Glowing Pink Portal Window + Flowing Project Titles */}
          <PortalSkillsBanner side="right" items={projectTitles} />

          {/* Leadership, Hackathons & Credentials Timeline */}
          <Timeline />

          {/* Curriculum Vitae & Resume Snapshot */}
          <ResumeSection />
        </main>

        {/* Contact & Footer */}
        <ContactFooter />
      </div>
    </div>
  );
}
