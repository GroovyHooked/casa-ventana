import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LEGAL_PATHS,
  LOCALE_CONFIG,
  LOGO_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site-config';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import type { LegalPageKind } from '@/lib/legal-metadata';

interface LegalPageViewProps {
  locale: Locale;
  kind: LegalPageKind;
}

export default function LegalPageView({ locale, kind }: LegalPageViewProps) {
  const t = TRANSLATIONS[locale];
  const isPrivacy = kind === 'privacy';
  const title = isPrivacy ? t.legalModal.privacyTitle : t.legalModal.termsTitle;
  const homePath = LOCALE_CONFIG[locale].path;
  const currentPath = LEGAL_PATHS[locale][kind];
  const otherLocale: Locale = locale === 'en' ? 'fr' : 'en';
  const otherPath = LEGAL_PATHS[otherLocale][kind];
  const otherDocPath = LEGAL_PATHS[locale][isPrivacy ? 'terms' : 'privacy'];
  const otherDocLabel = isPrivacy
    ? t.legalModal.termsTitle
    : t.legalModal.privacyTitle;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: `${SITE_URL}${homePath}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: title,
        item: `${SITE_URL}${currentPath}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <header className="px-4 sm:px-6 pt-5">
        <nav
          aria-label={t.navbar.navAriaLabel}
          className="max-w-4xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-[#D9D7D0]/60 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 flex items-center justify-between gap-4"
        >
          <Link
            href={homePath}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] whitespace-nowrap rounded-full pr-1"
          >
            <Image
              src={LOGO_IMAGE_PATH}
              alt=""
              width={40}
              height={40}
              priority
              sizes="40px"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span>{SITE_NAME}</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href={otherPath}
              hrefLang={LOCALE_CONFIG[otherLocale].hrefLang}
              scroll={false}
              className="rounded-full border border-[#D9D7D0] px-3 py-1.5 text-xs font-semibold text-[#555553] hover:text-[#141414] hover:bg-[#F2F1ED] transition-colors"
            >
              {otherLocale.toUpperCase()}
            </Link>
            <Link
              href={homePath}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {t.legalPages.backToVilla}
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-12 sm:py-16">
        <article className="max-w-4xl mx-auto rounded-[28px] bg-white border border-[#D9D7D0]/60 shadow-sm p-6 sm:p-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#555553] mb-6"
          >
            <Link href={homePath} className="hover:text-[#141414]">
              {t.legalPages.homeBreadcrumb}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#141414] font-medium">{title}</span>
          </nav>

          <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
            {t.legalModal.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#141414] mt-2 mb-3">
            {title}
          </h1>
          <p className="text-xs text-[#555553] mb-8">
            {t.legalPages.lastUpdated}
          </p>

          <div className="space-y-5 text-base leading-[26px] text-[#555553]">
            {isPrivacy ? (
              <>
                <p>{t.legalModal.privacyParagraphs[0]}</p>
                <p>
                  {t.legalModal.privacyParagraphs[1]}{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#141414] font-medium underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </>
            ) : (
              <div className="space-y-6">
                {t.legalModal.termsSections.map((section) => (
                  <section key={section.title} className="space-y-1.5">
                    <h2 className="font-display text-2xl text-[#141414]">
                      {section.title}
                    </h2>
                    <p>{section.body}</p>
                  </section>
                ))}
              </div>
            )}

            <div className="pt-6 mt-6 border-t border-[#EFEEEA] text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#141414]">{SITE_NAME}</p>
                <p>{t.footer.addressLine1}</p>
                <p>{t.footer.addressLine2}</p>
              </div>
              <div className="flex flex-col sm:items-end gap-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#141414] font-medium hover:underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="text-[#555553] hover:text-[#141414] tabular-nums"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#EFEEEA] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={homePath}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t.legalPages.backToVilla}
            </Link>
            <Link
              href={otherDocPath}
              className="text-sm text-[#555553] hover:text-[#141414] underline underline-offset-4"
            >
              {otherDocLabel}
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
