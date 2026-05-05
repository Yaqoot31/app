import { useEffect, useRef } from 'react';
import initHeroMatrix from '@/lib/heroMatrix';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cleanup = initHeroMatrix(containerRef.current);
    return cleanup;
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#050401',
      }}
    >
      <div
        ref={containerRef}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      />

      {/* Radial gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(ellipse at center, rgba(5,4,1,0.7) 0%, rgba(5,4,1,0.3) 50%, rgba(5,4,1,0.1) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          padding: '0 24px',
        }}
      >
        <h1
          className="font-orbitron font-bold text-center uppercase"
          style={{
            fontSize: 'clamp(32px, 6vw, 64px)',
            color: '#E0E1DD',
            letterSpacing: '4px',
            lineHeight: 1.2,
            textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          }}
        >
          <span style={{ display: 'block' }}>ARTIFICIAL INTELLIGENCE</span>
          <span style={{ display: 'block', marginTop: '8px' }}>
            SELF-THINKING SYSTEMS
          </span>
        </h1>

        <p
          className="font-jetbrains text-center"
          style={{
            fontSize: 'clamp(13px, 1.8vw, 16px)',
            color: '#E0E1DD',
            opacity: 0.75,
            maxWidth: '640px',
            marginTop: '24px',
            lineHeight: 1.6,
            textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          }}
        >
          Development, Self-Thinking Systems and Human-Centered Design — How We
          Build AI That Thinks, Learns, and Helps, Not Replaces.
        </p>

        <div
          className="font-jetbrains font-bold"
          style={{
            fontSize: '10px',
            color: '#FF5714',
            border: '1px solid #FF5714',
            padding: '8px 16px',
            borderRadius: '4px',
            marginTop: '32px',
            letterSpacing: '2px',
            textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          }}
        >
          RESEARCH PAPER | 2026 | 15 PAGES | GLOBAL EDITION
        </div>
      </div>

      {/* Bottom metadata */}
      <div
        className="font-jetbrains"
        style={{
          position: 'absolute',
          bottom: '48px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          fontSize: '11px',
          color: '#E0E1DD',
          opacity: 0.5,
          textAlign: 'center',
          textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          whiteSpace: 'nowrap',
        }}
      >
        BY YAQOOT NAWAB — IT Project Manager | AI Tech Researcher | System
        Architect
      </div>
    </section>
  );
}
