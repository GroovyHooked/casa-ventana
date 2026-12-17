'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (presetSubject?: string) => void;
}

const NAV_LINKS = [
  { href: '#villa', label: 'La Villa' },
  { href: '#chambres', label: 'Chambres' },
  { href: '#espaces', label: 'Espaces' },
  { href: '#retraite', label: 'Nature & Climat' },
  { href: '#art-de-vivre', label: 'Art de vivre' },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="w-full bg-[#141414] text-white py-2 px-4">
        <p className="max-w-7xl mx-auto text-center text-[13px] leading-5 text-white/90">
          Matapalo, Puntarenas · Villa vue océan & piscine au cœur de la forêt tropicale du Costa Rica.
        </p>
      </div>

      {/* Floating Sticky Navigation Bar (3-zone Top Bar Contract) */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <nav
          aria-label="Navigation principale"
          className="max-w-7xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-[#D9D7D0]/60 px-5 py-2.5 flex items-center justify-between gap-8"
        >
          {/* Zone 1: Brand wordmark (single line, no clutter) */}
          <a
            href="#top"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] rounded-full"
          >
            Casa Ventana
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#555553] hover:text-[#141414] hover:underline underline-offset-4 decoration-[#E2B44F] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Zone 3: 1 primary action (+ mobile menu trigger on <lg) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-5 py-2.5 text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap shrink-0"
            >
              Vérifier la disponibilité
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9D7D0] bg-white text-[#141414] hover:bg-[#F2F1ED] transition-colors shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-[24px] bg-white border border-[#D9D7D0] shadow-lg p-5 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#tarifs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors"
            >
              Tarifs & Localisation
            </a>
          </div>
        )}
      </header>
    </>
  );
}
