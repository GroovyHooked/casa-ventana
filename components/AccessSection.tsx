'use client';

import Link from 'next/link';
import { ArrowRight, Car, Info, Plane, ShoppingBasket } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { GUIDE_PATHS } from '@/lib/site-config';

const ACCESS_ICONS = {
  plane: Plane,
  car: Car,
  supplies: ShoppingBasket,
} as const;

interface AccessSectionProps {
  onOpenBooking: (presetSubject?: string) => void;
}

export default function AccessSection({ onOpenBooking }: AccessSectionProps) {
  const { locale, t } = useLanguage();
  const section = t.accessSection;
  const accessGuidePath = GUIDE_PATHS[locale].access;

  return (
    <section id="acces" className="scroll-mt-18 py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              {section.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
              {section.title}
            </h2>
            <p className="text-base leading-[26px] text-[#555553] text-pretty">
              {section.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
            <Link
              href={accessGuidePath}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D9D7D0] bg-white text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-[#F2F1ED] whitespace-nowrap"
            >
              <span>{section.guideLink}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => onOpenBooking(section.bookingSubject)}
              className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white whitespace-nowrap"
            >
              {section.cta}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {section.cards.map((card, index) => {
            const Icon = ACCESS_ICONS[card.id];
            return (
              <article
                key={card.id}
                className="rounded-[24px] bg-white p-6 shadow-sm border border-[#D9D7D0]/50 flex flex-col gap-4 h-full"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#795900] tabular-nums">
                    {String(index + 1).padStart(2, '0')} · {card.label}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display text-[28px] leading-[32px] tracking-[-0.25px] text-[#141414] text-balance">
                  {card.title}
                </h3>
                <p className="text-sm leading-[22px] text-[#555553] text-pretty">
                  {card.description}
                </p>
                <span className="mt-auto pt-4 border-t border-[#D9D7D0] text-xs font-medium text-[#141414] tabular-nums">
                  {card.meta}
                </span>
              </article>
            );
          })}
        </div>

        <p className="mt-6 rounded-[20px] bg-[#EFEEEA] border border-[#D9D7D0]/70 px-5 py-4 flex items-start gap-3 text-sm leading-[22px] text-[#555553] text-pretty">
          <Info
            className="w-4 h-4 mt-[3px] text-[#795900] shrink-0"
            aria-hidden="true"
          />
          <span>{section.note}</span>
        </p>
      </div>
    </section>
  );
}
