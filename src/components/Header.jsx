import { useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Models', href: '#models' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#about" className="text-xl font-bold text-gray-900 tracking-tight">
          <span className="text-accent-600">&lt;</span>
          AKA
          <span className="text-accent-600">/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-accent-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a href="#ml-gui" className="btn-primary text-sm py-2 px-4">
            Try My Models
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-2 text-gray-600 hover:text-accent-600"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <nav className="section-container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-accent-600 py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ml-gui"
              className="btn-primary text-sm py-2 px-4 text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Try My Models
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
