import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-12">
        <span className="font-mono text-[#c770f0] text-base md:text-lg">01.</span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f5f3ff] tracking-tight">
          About & Academic Background
        </h2>
        <div className="flex-1 h-px bg-[#2d224a] ml-4 max-w-xs" />
      </div>

      {/* Bio Narrative (Full Width without Pillars Box) */}
      <div className="max-w-4xl space-y-5 text-[#b4abcc] leading-relaxed text-base sm:text-lg">
        <p>
          Hello! I am <span className="text-[#f5f3ff] font-semibold">Askani Rakshitha</span>, a pre-final year student pursuing my Bachelor of Engineering in{' '}
          <span className="text-[#c770f0] font-medium">Information Science and Engineering</span> at{' '}
          <span className="text-[#f5f3ff] font-semibold">Acharya Institute of Technology, Bengaluru</span>.
        </p>

        <p>
          My engineering interests lie in{' '}
          <span className="text-[#f5f3ff] font-medium">
            full-stack development, artificial intelligence, and building scalable software solutions
          </span>
          . I enjoy designing intuitive user interfaces, working with databases, and understanding how frontend and backend systems work together. I am particularly interested in exploring intelligent applications, modern web technologies, and efficient problem-solving approaches to create meaningful digital experiences.
        </p>

        <p>
          Alongside full-stack and deep learning engineering, I am actively sharpening my fundamentals in algorithms, computer systems, and computational theory as a{' '}
          <span className="text-[#c770f0] font-bold font-mono">GATE 2027 (CS & IT) aspirant</span>.
        </p>

        {/* Quick Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-[#171128] border border-[#2d224a] flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-[#c770f0] mt-1 shrink-0" />
            <div>
              <h4 className="text-xs font-mono uppercase text-[#8a7ea6]">Department & College</h4>
              <p className="text-sm font-semibold text-[#f5f3ff] mt-0.5">B.E. ISE @ Acharya Institute of Technology</p>
              <p className="text-xs font-mono text-[#c770f0] mt-1">CGPA: 9.3 / 10.0 • Graduating 2028</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#171128] border border-[#2d224a] flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#c770f0] mt-1 shrink-0" />
            <div>
              <h4 className="text-xs font-mono uppercase text-[#8a7ea6]">Location</h4>
              <p className="text-sm font-semibold text-[#f5f3ff] mt-0.5">Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
