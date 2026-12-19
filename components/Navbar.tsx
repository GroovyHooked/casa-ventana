"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LOCALE_CONFIG, LOGO_IMAGE_PATH, SITE_NAME } from "@/lib/site-config";
import type { Locale } from "@/lib/translations";

interface NavbarProps {
  onOpenBooking: (presetSubject?: string) => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { locale, t } = useLanguage();

  const navLinks = [
    { href: "#villa", label: t.navbar.links.villa },
    { href: "#espaces", label: t.navbar.links.spaces },
    { href: "#chambres", label: t.navbar.links.rooms },
    { href: "#retraite", label: t.navbar.links.retreat },
    { href: "#art-de-vivre", label: t.navbar.links.lifestyle },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const renderLanguageSwitcher = (className = "") => (
    <div
      role="group"
      aria-label={t.navbar.languageLabel}
      className={`inline-flex items-center rounded-full border border-[#D9D7D0] bg-[#F7F6F2] p-0.5 shrink-0 ${className}`}
    >
      {LOCALES.map((item) => {
        const isActive = locale === item.code;
        const config = LOCALE_CONFIG[item.code];
        return (
          <Link
            key={item.code}
            href={config.path}
            hrefLang={config.hrefLang}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            onClick={(e) => {
              if (isActive) e.preventDefault();
              setMobileMenuOpen(false);
            }}
            className={`px-2.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap ${
              isActive
                ? "bg-[#141414] text-white"
                : "text-[#555553] hover:text-[#141414]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="w-full bg-[#141414] text-white py-2 px-4">
        <p className="max-w-7xl mx-auto text-center text-[13px] leading-5 text-white/90">
          {t.navbar.announcement}
        </p>
      </div>

      {/* Floating Sticky Navigation Bar (3-zone Top Bar Contract) */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <nav
          aria-label={t.navbar.navAriaLabel}
          className="max-w-7xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-[#D9D7D0]/60 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 flex items-center justify-between gap-4 sm:gap-6"
        >
          {/* Zone 1: Brand emblem + wordmark (single line, crisp legibility) */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] rounded-full pr-1"
          >
            <Image
              src={LOGO_IMAGE_PATH}
              alt=""
              width={44}
              height={44}
              priority
              sizes="44px"
              className="w-10 h-10 xl:w-11 xl:h-11 object-contain shrink-0"
            />
            <span>{SITE_NAME}</span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#555553] hover:text-[#141414] hover:underline underline-offset-4 decoration-[#E2B44F] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Zone 3: Language switcher + 1 primary action (+ mobile menu trigger on <lg) */}
          <div className="flex items-center gap-2 shrink-0">
            {renderLanguageSwitcher("hidden sm:inline-flex")}

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap shrink-0"
            >
              {t.navbar.cta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? t.navbar.closeMenu : t.navbar.openMenu
              }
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
            {navLinks.map((link) => (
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
              href="#acces"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors"
            >
              {t.navbar.links.access}
            </a>
            <a
              href="#tarifs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors"
            >
              {t.navbar.links.rates}
            </a>

            <div className="mt-2 pt-3 border-t border-[#EFEEEA] px-4 flex items-center justify-between">
              <span className="text-sm font-medium text-[#555553]">
                {t.navbar.languageLabel}
              </span>
              {renderLanguageSwitcher()}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
