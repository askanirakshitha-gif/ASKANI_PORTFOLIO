import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import TiltBox3D from './TiltBox3D';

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

      {/* Bio Narrative & Photo Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5 text-[#b4abcc] leading-relaxed text-base sm:text-lg">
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
            <TiltBox3D maxTilt={10} className="p-4 rounded-xl flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-[#22D3EE] mt-1 shrink-0 relative z-10" />
              <div className="relative z-10">
                <h4 className="text-xs font-mono uppercase text-[#8a7ea6]">Department & College</h4>
                <p className="text-sm font-semibold text-[#f5f3ff] mt-0.5">B.E. ISE @ Acharya Institute of Technology</p>
                <p className="text-xs font-mono text-[#c770f0] mt-1">CGPA: 9.3 / 10.0 • Graduating 2028</p>
              </div>
            </TiltBox3D>

            <TiltBox3D maxTilt={10} className="p-4 rounded-xl flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#22D3EE] mt-1 shrink-0 relative z-10" />
              <div className="relative z-10">
                <h4 className="text-xs font-mono uppercase text-[#8a7ea6]">Location</h4>
                <p className="text-sm font-semibold text-[#f5f3ff] mt-0.5">Bengaluru, Karnataka, India</p>
              </div>
            </TiltBox3D>
          </div>
        </div>

        {/* Right Column: Profile Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <TiltBox3D maxTilt={8} className="w-full max-w-[340px] rounded-2xl p-1">
            <div className="relative z-10 rounded-xl overflow-hidden bg-[#07090E]">
              <img
                src="/askani_about.jpg"
                alt="Askani Rakshitha"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </TiltBox3D>
        </div>
      </div>
    </section>
  );
}
