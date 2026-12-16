import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full py-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left Floating Brand Pill */}
        <a
          href="#top"
          className="glass-panel group flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
        >
          <span className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-[#FF6B5B]/80 transition-transform group-hover:scale-105">
            <img
              src={PROFILE.portraitImage}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="font-display text-sm font-bold tracking-tight text-white">
            {PROFILE.name}
          </span>
        </a>

        {/* Center Floating Glass Flyout Pill (Tidewell style) */}
        <div className="glass-panel hidden items-center gap-1 rounded-full p-1.5 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-medium text-[#F4EDE0]/85 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Floating Action Pill */}
        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B5B] px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-[#FF6B5B]/30 transition hover:bg-[#ff5745] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B5B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Floating Glass Flyout */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="glass-panel mx-4 mt-2 rounded-3xl p-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-base font-medium text-[#F4EDE0]/90 transition hover:bg-white/15 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF6B5B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff5745]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
