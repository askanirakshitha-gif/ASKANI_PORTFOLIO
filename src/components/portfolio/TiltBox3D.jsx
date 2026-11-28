import React, { useState, useRef } from 'react';

/**
 * Reusable interactive 3D tilt container matching the obsidian #07090E
 * card style with cyan (#22D3EE) and neon purple (#A855F7) border glow.
 */
export default function TiltBox3D({
  children,
  className = '',
  maxTilt = 8,
  onClick,
  borderClass = 'border-[#22D3EE]/30 hover:border-[#A855F7]/75',
}) {
  const boxRef = useRef(null);
  const [tilt, setTilt] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glowX: '50%',
    glowY: '50%',
  });

  const handleMouseMove = (e) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTilt({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      glowX: `${((x / rect.width) * 100).toFixed(1)}%`,
      glowY: `${((y / rect.height) * 100).toFixed(1)}%`,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      glowX: '50%',
      glowY: '50%',
    });
  };

  return (
    <div
      ref={boxRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: tilt.transform,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative bg-[#07090E]/95 border ${borderClass} shadow-[0_0_24px_rgba(34,211,238,0.1),0_0_32px_rgba(168,85,247,0.12)] hover:shadow-[0_0_30px_rgba(34,211,238,0.28),0_0_44px_rgba(168,85,247,0.34)] transition-[transform,border-color,box-shadow] duration-200 ease-out ${className}`}
    >
      {/* Interactive Cursor-Tracking Cyan/Violet Specular Highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.glowX} ${tilt.glowY}, rgba(34, 211, 238, 0.12), rgba(168, 85, 247, 0.08) 45%, transparent 75%)`,
        }}
      />
      {children}
    </div>
  );
}
