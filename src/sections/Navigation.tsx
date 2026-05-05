import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(5, 4, 1, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled ? '1px solid #222222' : '1px solid transparent',
      }}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-16 px-6 md:px-12">
        <div
          className="font-orbitron font-bold text-sm tracking-[3px] cursor-pointer"
          style={{ color: '#FF5714' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Y.NAWAB
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo('paper-sections')}
            className="font-jetbrains text-xs tracking-[1px] uppercase transition-colors duration-300 hover:text-[#FF5714]"
            style={{ color: '#E0E1DD' }}
          >
            Sections
          </button>
          <button
            onClick={() => scrollTo('alfa-os')}
            className="font-jetbrains text-xs tracking-[1px] uppercase transition-colors duration-300 hover:text-[#FF5714]"
            style={{ color: '#E0E1DD' }}
          >
            Alfa OS
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="font-jetbrains text-xs tracking-[1px] uppercase transition-colors duration-300 hover:text-[#FF5714]"
            style={{ color: '#E0E1DD' }}
          >
            Contact
          </button>
          <a
            href="/Yaqoot_Nawab_AI_Research_Paper_v3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-orbitron font-bold text-[11px] tracking-[1px] uppercase px-6 py-2.5 rounded-full transition-all duration-300"
            style={{
              background: '#FF5714',
              color: '#050401',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#E0E1DD';
              e.currentTarget.style.color = '#FF5714';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#FF5714';
              e.currentTarget.style.color = '#050401';
            }}
          >
            View Paper
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: '#E0E1DD' }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ background: 'rgba(5, 4, 1, 0.98)' }}
        >
          <button
            onClick={() => scrollTo('paper-sections')}
            className="font-jetbrains text-sm tracking-[1px] uppercase text-left"
            style={{ color: '#E0E1DD' }}
          >
            Sections
          </button>
          <button
            onClick={() => scrollTo('alfa-os')}
            className="font-jetbrains text-sm tracking-[1px] uppercase text-left"
            style={{ color: '#E0E1DD' }}
          >
            Alfa OS
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="font-jetbrains text-sm tracking-[1px] uppercase text-left"
            style={{ color: '#E0E1DD' }}
          >
            Contact
          </button>
          <a
            href="/Yaqoot_Nawab_AI_Research_Paper_v3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-orbitron font-bold text-xs tracking-[1px] uppercase px-6 py-3 rounded-full text-center inline-block"
            style={{ background: '#FF5714', color: '#050401' }}
          >
            View Paper
          </a>
        </div>
      )}
    </nav>
  );
}
