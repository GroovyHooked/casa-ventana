'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { CONTACT_EMAIL } from '@/lib/site-config';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export default function LegalModal({ docType, onClose }: LegalModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              {t.legalModal.eyebrow}
            </span>
            <h2
              id="legal-modal-title"
              className="font-display text-3xl text-[#141414] mt-1"
            >
              {isPrivacy ? t.legalModal.privacyTitle : t.legalModal.termsTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.legalModal.closeAriaLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9D7D0] text-[#141414] hover:bg-[#F2F1ED] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[#555553] max-h-[60vh] overflow-y-auto pr-1">
          {isPrivacy ? (
            <>
              <p>{t.legalModal.privacyParagraphs[0]}</p>
              <p>
                {t.legalModal.privacyParagraphs[1]}{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#141414] font-medium underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </>
          ) : (
            <div className="space-y-4">
              {t.legalModal.termsSections.map((section) => (
                <div key={section.title} className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#141414]">
                    {section.title}
                  </h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#EFEEEA] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#141414] text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {t.legalModal.acknowledge}
          </button>
        </div>
      </div>
    </div>
  );
}

