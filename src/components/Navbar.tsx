'use client';

import {useEffect, useState} from 'react';
import ThemeSwitcher from '@/components/ThemeSwitcher';

const links = [
  {href: '#projects', label: 'Projects'},
  {href: '#mini-projects', label: 'Mini-Projects'},
  {href: '#certificates', label: 'Certificates'},
  {href: '#contact', label: 'Contact'},
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[min(94%,720px)] -translate-x-1/2">
      <nav className="glass-nav flex items-center justify-between gap-2 rounded-full px-3 py-3 sm:gap-4 sm:px-5 sm:py-3">
        <a href="#top" className="shrink-0 font-display text-xs font-semibold leading-none tracking-tight text-ink sm:text-sm">
          Fatih<span className="text-teal">.</span>
        </a>
        <ul className="no-scrollbar hidden min-w-0 items-center gap-2 overflow-x-auto sm:flex sm:gap-6">
          {links.map((link) => (
            <li key={link.href} className="shrink-0">
              <a href={link.href} className="font-body text-[12px] leading-none text-ink-muted transition-colors hover:text-ink sm:text-sm">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex min-w-0 shrink items-center gap-1.5 sm:ml-4 sm:shrink-0 sm:gap-2">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="glass-panel flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink sm:hidden">
            {mobileMenuOpen ? (
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-4 w-4">
                <path strokeLinecap="round" d="M5 5l10 10M15 5L5 15" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="h-4 w-4">
                <path strokeLinecap="round" d="M4 6h12M4 10h12M4 14h12" />
              </svg>
            )}
          </button>
          <ThemeSwitcher className="min-w-0 shrink" />
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="mobile-nav-panel glass-panel-strong absolute inset-x-0 top-full mt-2 rounded-3xl p-2.5 sm:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-body text-sm leading-relaxed text-ink transition-colors hover:bg-white/8">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
