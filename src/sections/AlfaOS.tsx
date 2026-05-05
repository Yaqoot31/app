import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function AlfaOS() {
  const { ref, isVisible } = useScrollReveal();
  const terminalRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState('');
  const [hasTyped, setHasTyped] = useState(false);

  const terminalContent = `$ alfa-os init --cloud
[ALFA] Initializing neural kernel...  OK
[ALFA] Loading distributed memory grid...  OK
[ALFA] Connecting to global node network...  OK
[ALFA] 4,847 nodes active across 142 countries
[ALFA] Self-thinking layer: ENABLED
[ALFA] Welcome to Alfa OS v3.0 — The Future`;

  useEffect(() => {
    if (isVisible && !hasTyped && terminalRef.current) {
      setHasTyped(true);
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setTypedText(terminalContent.slice(0, i));
        if (i >= terminalContent.length) {
          clearInterval(interval);
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isVisible, hasTyped]);

  return (
    <section id="alfa-os" style={{ background: '#111111', padding: '120px 0' }}>
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left column - 55% */}
          <div className="lg:w-[55%]">
            <div
              className="font-jetbrains font-bold text-xs tracking-[2px] uppercase mb-4"
              style={{ color: '#FF5714' }}
            >
              ALFA OS
            </div>
            <h2
              className="font-orbitron font-bold uppercase"
              style={{
                fontSize: 'clamp(28px, 4vw, 48px)',
                color: '#E0E1DD',
                letterSpacing: '3px',
                lineHeight: 1.2,
              }}
            >
              Cloud Computing
              <br />
              is the Future
            </h2>
            <p
              className="font-jetbrains mt-6"
              style={{
                fontSize: '15px',
                color: '#E0E1DD',
                opacity: 0.7,
                lineHeight: 1.6,
                maxWidth: '480px',
              }}
            >
              An example operating system built entirely in the cloud — no local
              hardware, no installation limits, just pure computational power
              distributed across global nodes.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Zero local footprint — run from any device with a browser',
                'Neural processing at the edge — AI inference distributed globally',
                'Self-healing infrastructure — auto-scales based on demand',
                'Quantum-ready architecture — prepared for post-classical computing',
                'Human-AI collaboration layer — built-in assistant for every workflow',
              ].map((item) => (
                <li
                  key={item}
                  className="font-jetbrains flex items-start gap-3"
                  style={{
                    fontSize: '13px',
                    color: '#E0E1DD',
                    opacity: 0.6,
                    lineHeight: 1.8,
                  }}
                >
                  <span
                    className="mt-1.5 inline-block flex-shrink-0"
                    style={{
                      width: '4px',
                      height: '4px',
                      background: '#FF5714',
                    }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <button
              className="font-jetbrains font-bold text-xs tracking-[1px] uppercase mt-8 transition-all duration-300"
              style={{
                background: 'transparent',
                border: '1px solid #FF5714',
                color: '#FF5714',
                padding: '12px 32px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FF5714';
                e.currentTarget.style.color = '#050401';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#FF5714';
              }}
            >
              EXPLORE ALFA OS
            </button>
          </div>

          {/* Right column - Terminal */}
          <div className="lg:w-[45%]">
            <div
              ref={terminalRef}
              style={{
                background: '#0a0a0a',
                border: '1px solid #333',
                borderRadius: '4px',
                padding: '20px',
                minHeight: '280px',
              }}
            >
              {/* Top bar */}
              <div className="flex gap-2 mb-4">
                <span
                  className="inline-block rounded-full"
                  style={{ width: '8px', height: '8px', background: '#ff5f56' }}
                />
                <span
                  className="inline-block rounded-full"
                  style={{ width: '8px', height: '8px', background: '#ffbd2e' }}
                />
                <span
                  className="inline-block rounded-full"
                  style={{ width: '8px', height: '8px', background: '#27c93f' }}
                />
              </div>
              <pre
                className="font-jetbrains"
                style={{
                  fontSize: '12px',
                  color: '#08A045',
                  lineHeight: 1.8,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {typedText}
                <span
                  className="inline-block ml-0.5"
                  style={{
                    width: '8px',
                    height: '15px',
                    background: '#08A045',
                    animation: 'blink 1s step-end infinite',
                    verticalAlign: 'middle',
                  }}
                />
              </pre>
            </div>
          </div>
        </div>

        {/* Stat pills */}
        <div className="flex flex-wrap gap-4 mt-12">
          {[
            { label: '4,847', sub: 'NODES' },
            { label: '142', sub: 'COUNTRIES' },
            { label: '99.99%', sub: 'UPTIME' },
          ].map((stat) => (
            <div
              key={stat.sub}
              style={{
                background: '#222222',
                border: '1px solid #333',
                padding: '12px 24px',
              }}
            >
              <span
                className="font-orbitron font-bold"
                style={{ fontSize: '14px', color: '#FF5714' }}
              >
                {stat.label}
              </span>{' '}
              <span
                className="font-orbitron"
                style={{ fontSize: '11px', color: '#E0E1DD' }}
              >
                {stat.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Blink animation */}
        <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
        `}</style>
      </div>
    </section>
  );
}
