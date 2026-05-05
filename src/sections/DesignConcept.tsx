import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function DesignConcept() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section style={{ background: '#050401', padding: '120px 0' }}>
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12 text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <h2
          className="font-orbitron font-bold uppercase"
          style={{
            fontSize: 'clamp(24px, 4vw, 40px)',
            color: '#FF5714',
            letterSpacing: '3px',
            lineHeight: 1.2,
          }}
        >
          DESIGN & CONCEPT BY
          <br />
          YAQOOT NAWAB
        </h2>
        <p
          className="font-jetbrains mt-6"
          style={{
            fontSize: '14px',
            color: '#E0E1DD',
            opacity: 0.6,
          }}
        >
          IT Project Manager | AI Tech Researcher | System Architect
        </p>
        <p
          className="font-jetbrains mt-2"
          style={{
            fontSize: '12px',
            color: '#E0E1DD',
            opacity: 0.4,
          }}
        >
          Certificate ID: CDAI-YN-2026-0504-7842 | Islamabad, Pakistan | 2026
        </p>

        {/* Horizontal rule */}
        <div
          className="mx-auto mt-8"
          style={{
            width: '60px',
            height: '1px',
            background: '#FF5714',
          }}
        />

        <blockquote
          className="font-jetbrains italic mx-auto mt-8"
          style={{
            fontSize: '16px',
            color: '#E0E1DD',
            opacity: 0.7,
            maxWidth: '640px',
            lineHeight: 1.7,
          }}
        >
          "AI is not just the future — it is the foundation we build today. Every
          system I design, every project I deliver, and every concept I research
          is a brick in that foundation."
        </blockquote>
      </div>
    </section>
  );
}
