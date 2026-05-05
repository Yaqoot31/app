import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Overview() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      style={{ background: '#050401', padding: '120px 0' }}
    >
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12 fade-in-up"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <p
          className="font-jetbrains font-bold"
          style={{
            fontSize: 'clamp(20px, 3vw, 28px)',
            color: '#E0E1DD',
            lineHeight: 1.5,
            maxWidth: '720px',
          }}
        >
          This research paper by Yaqoot Nawab presents a comprehensive,
          practical framework for developing{' '}
          <span style={{ color: '#FF5714' }}>self-thinking</span> artificial
          intelligence systems inspired by{' '}
          <span style={{ color: '#FF5714' }}>human brain</span> functionality.
        </p>
        <p
          className="font-jetbrains"
          style={{
            fontSize: '15px',
            color: '#E0E1DD',
            opacity: 0.7,
            maxWidth: '640px',
            marginTop: '24px',
            lineHeight: 1.7,
          }}
        >
          It explores how AI can be taught progressively — just as we teach
          humans — through layered learning, real-world feedback, and adaptive
          reasoning. The paper covers AI development across developing nations,
          education reform, labour assistance, and global human empowerment. It
          includes practical code examples, real-world data, and architecture
          blueprints. The central thesis: AI is not a replacement for humans —
          it is the most powerful assistant humanity has ever built.
        </p>
      </div>
    </section>
  );
}
