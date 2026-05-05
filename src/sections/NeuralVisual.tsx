import { useEffect, useRef } from 'react';
import initNeuralField from '@/lib/neuralField';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function NeuralVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, isVisible } = useScrollReveal();

  useEffect(() => {
    if (!containerRef.current) return;
    const cleanup = initNeuralField(containerRef.current);
    return cleanup;
  }, []);

  return (
    <section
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

      {/* Content overlay */}
      <div
        ref={ref}
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          padding: '0 24px',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <h2
          className="font-orbitron font-bold text-center uppercase"
          style={{
            fontSize: 'clamp(28px, 5vw, 56px)',
            color: '#E0E1DD',
            letterSpacing: '4px',
            lineHeight: 1.2,
            textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          }}
        >
          <span style={{ display: 'block' }}>THE ARCHITECTURE</span>
          <span style={{ display: 'block', marginTop: '8px' }}>OF THOUGHT</span>
        </h2>
        <p
          className="font-jetbrains text-center mt-4"
          style={{
            fontSize: 'clamp(13px, 1.6vw, 15px)',
            color: '#E0E1DD',
            opacity: 0.6,
            maxWidth: '560px',
            lineHeight: 1.6,
            textShadow: '0 2px 30px rgba(5,4,1,0.8)',
          }}
        >
          Every neuron, every synapse, every connection — mapped, understood,
          and replicated in silicon. The brain is not magic. It is engineering.
        </p>
      </div>

      {/* Bottom-left labels */}
      <div
        className="hidden md:flex flex-col gap-3"
        style={{
          position: 'absolute',
          bottom: '48px',
          left: '48px',
          zIndex: 2,
        }}
      >
        {[
          { color: '#FF5714', text: '86B NEURONS MAPPED' },
          { color: '#08A045', text: '100T SYNAPSES ACTIVE' },
          { color: '#1B5299', text: 'SELF-THINKING ENABLED' },
        ].map((label) => (
          <div key={label.text} className="flex items-center gap-2">
            <span
              className="inline-block rounded-full"
              style={{
                width: '6px',
                height: '6px',
                background: label.color,
              }}
            />
            <span
              className="font-jetbrains"
              style={{
                fontSize: '10px',
                color: '#E0E1DD',
                opacity: 0.5,
                letterSpacing: '1px',
              }}
            >
              {label.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
