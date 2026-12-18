'use client';

import { ChevronDown } from 'lucide-react';
import { getFaqItems } from '@/lib/villa-data';
import { useLanguage } from '@/lib/i18n';

interface FaqSectionProps {
  onOpenBooking: (presetSubject?: string) => void;
}

export default function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const { locale, t } = useLanguage();
  const items = getFaqItems(locale);

  return (
    <section id="faq" className="scroll-mt-18 pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col items-start gap-4 lg:sticky lg:top-24">
          <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
            {t.faqSection.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[52px] lg:leading-[56px] tracking-[-1px] text-[#141414] text-balance">
            {t.faqSection.title}
          </h2>
          <p className="text-base leading-[26px] text-[#555553] text-pretty">
            {t.faqSection.description}
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking(t.faqSection.bookingSubject)}
            className="mt-2 inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white whitespace-nowrap"
          >
            {t.faqSection.cta}
          </button>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          {items.map((item, index) => (
            <details
              key={item.id}
              open={index === 0}
              className="group rounded-[20px] bg-white border border-[#D9D7D0]/60 shadow-sm open:shadow-md transition-shadow"
            >
              <summary className="list-none cursor-pointer px-6 py-5 flex items-center justify-between gap-4 text-left select-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-xl sm:text-2xl text-[#141414] leading-snug">
                  {item.question}
                </h3>
                <span className="w-8 h-8 rounded-full bg-[#F7F6F2] border border-[#D9D7D0]/80 flex items-center justify-center shrink-0 text-[#141414] transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-6 pb-5 pt-0 text-sm sm:text-[15px] leading-[24px] text-[#555553] text-pretty">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
