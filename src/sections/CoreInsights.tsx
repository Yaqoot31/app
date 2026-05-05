import { useScrollReveal } from '@/hooks/useScrollReveal';

const insights = [
  {
    num: '01',
    title: 'Brain-Inspired Design',
    desc: '86 billion neurons, 100 trillion connections — AI mirrors human neuroplasticity through backpropagation and gradient descent.',
    img: '/images/img-card-brain.jpg',
  },
  {
    num: '02',
    title: 'The Teaching Model',
    desc: 'Show, Predict, Correct, Repeat — the same loop we use to teach children, now applied to machine learning at scale.',
    img: '/images/img-card-teaching.jpg',
  },
  {
    num: '03',
    title: 'Agentic Evolution',
    desc: 'From reactive (Gen 1) to agentic (Gen 2) to self-thinking (Gen 3) — AI that sets its own goals and rewrites its training data.',
    img: '/images/img-card-agentic.jpg',
  },
  {
    num: '04',
    title: 'Labour Augmentation',
    desc: "AI won't replace a bricklayer. But a bricklayer with AI outperforms ten who don't. Every worker deserves a superpower.",
    img: '/images/img-card-labour.jpg',
  },
  {
    num: '05',
    title: 'Global Impact',
    desc: '300 million roles transformed, 280,000 lives saved annually through early detection — the developing world gains the most.',
    img: '/images/img-card-global.jpg',
  },
];

export default function CoreInsights() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section style={{ background: '#111111', padding: '120px 0' }}>
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div
          className="font-jetbrains font-bold text-xs tracking-[2px] uppercase mb-12"
          style={{ color: '#FF5714' }}
        >
          05 CORE INSIGHTS
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {insights.map((insight, idx) => (
            <div
              key={insight.num}
              className="group cursor-pointer transition-all duration-300"
              style={{
                background: '#222222',
                border: '1px solid #333',
                padding: '32px 24px',
                minHeight: '380px',
                transform: isVisible
                  ? 'translateY(0)'
                  : 'translateY(40px)',
                opacity: isVisible ? 1 : 0,
                transition: `opacity 0.6s ease-out ${idx * 0.1}s, transform 0.6s ease-out ${idx * 0.1}s, border-color 0.3s ease`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#FF5714';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#333';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div
                className="w-full h-32 mb-4 overflow-hidden"
                style={{ borderRadius: '4px' }}
              >
                <img
                  src={insight.img}
                  alt={insight.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div
                className="font-orbitron font-bold"
                style={{ fontSize: '48px', color: '#FF5714', lineHeight: 1 }}
              >
                {insight.num}
              </div>
              <div
                className="font-orbitron font-medium mt-4 uppercase"
                style={{
                  fontSize: '14px',
                  color: '#E0E1DD',
                  letterSpacing: '1px',
                }}
              >
                {insight.title}
              </div>
              <div
                className="font-jetbrains mt-3"
                style={{
                  fontSize: '12px',
                  color: '#E0E1DD',
                  opacity: 0.5,
                  lineHeight: 1.6,
                }}
              >
                {insight.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
