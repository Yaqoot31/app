import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={{ background: '#111111', padding: '120px 0' }}>
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
          {/* Left column - 45% */}
          <div className="lg:w-[45%]">
            <h2
              className="font-orbitron font-bold"
              style={{
                fontSize: 'clamp(24px, 3vw, 40px)',
                color: '#E0E1DD',
                letterSpacing: '2px',
              }}
            >
              Connect
            </h2>
            <p
              className="font-jetbrains mt-4"
              style={{
                fontSize: '15px',
                color: '#E0E1DD',
                opacity: 0.6,
                lineHeight: 1.6,
              }}
            >
              For collaborations, research partnerships, or inquiries about this
              paper and future AI projects.
            </p>
            <a
              href="mailto:ranayaqoot@gmail.com"
              className="font-jetbrains font-bold text-sm flex items-center gap-2 mt-6 transition-opacity duration-300 hover:opacity-80"
              style={{ color: '#FF5714' }}
            >
              <Mail size={16} />
              ranayaqoot@gmail.com, +923126406045
            </a>
          </div>

          {/* Right column - 55% */}
          <div className="lg:w-[55%]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                placeholder="Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="font-jetbrains w-full bg-transparent border-0 border-b py-4 text-[15px] outline-none transition-colors duration-300 focus:border-[#FF5714]"
                style={{
                  color: '#E0E1DD',
                  borderBottom: '1px solid #333',
                }}
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="font-jetbrains w-full bg-transparent border-0 border-b py-4 text-[15px] outline-none transition-colors duration-300 focus:border-[#FF5714]"
                style={{
                  color: '#E0E1DD',
                  borderBottom: '1px solid #333',
                }}
              />
              <textarea
                placeholder="Message"
                required
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="font-jetbrains w-full bg-transparent border-0 border-b py-4 text-[15px] outline-none transition-colors duration-300 focus:border-[#FF5714] resize-y"
                style={{
                  color: '#E0E1DD',
                  borderBottom: '1px solid #333',
                  minHeight: '120px',
                }}
              />
              <button
                type="submit"
                className="font-jetbrains font-bold text-xs tracking-[1px] uppercase flex items-center gap-2 transition-all duration-300"
                style={{
                  background: '#FF5714',
                  color: '#050401',
                  padding: '14px 32px',
                  borderRadius: '4px',
                  border: 'none',
                  marginTop: '24px',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#E0E1DD';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FF5714';
                }}
              >
                <Send size={14} />
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
