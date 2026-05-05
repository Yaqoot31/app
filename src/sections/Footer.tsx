export default function Footer() {
  const links = [
    { name: 'LinkedIn', href: '#' },
    { name: 'GitHub', href: '#' },
    { name: 'ResearchGate', href: '#' },
    { name: 'Twitter/X', href: '#' },
  ];

  return (
    <footer
      style={{
        background: '#050401',
        borderTop: '1px solid #222222',
        padding: '32px 0',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="font-jetbrains"
          style={{ fontSize: '11px', color: '#E0E1DD', opacity: 0.4 }}
        >
          2026 YAQOOT NAWAB
        </span>
        <div className="flex gap-6">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-jetbrains transition-colors duration-300 hover:text-[#FF5714]"
              style={{ fontSize: '11px', color: '#E0E1DD', opacity: 0.4 }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
