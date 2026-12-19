import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  GUIDE_PATHS,
  LEGAL_PATHS,
  LOCALE_CONFIG,
  LOGO_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
  type GuideSlugKey,
} from '@/lib/site-config';
import { getGuideArticle } from '@/lib/guides-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';

interface GuidePageViewProps {
  locale: Locale;
  guideKey: GuideSlugKey;
}

export default function GuidePageView({
  locale,
  guideKey,
}: GuidePageViewProps) {
  const article = getGuideArticle(locale, guideKey);
  const t = TRANSLATIONS[locale];
  const config = LOCALE_CONFIG[locale];
  const homePath = config.path;
  const currentPath = GUIDE_PATHS[locale][guideKey];
  const otherLocale: Locale = locale === 'en' ? 'fr' : 'en';
  const otherLocalePath = GUIDE_PATHS[otherLocale][guideKey];
  const relatedKey: GuideSlugKey = guideKey === 'osa' ? 'access' : 'osa';
  const relatedPath = GUIDE_PATHS[locale][relatedKey];
  const legalPaths = LEGAL_PATHS[locale];

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        inLanguage: config.htmlLang,
        datePublished: article.updatedAt,
        dateModified: article.updatedAt,
        image: `${SITE_URL}${article.heroImage}`,
        mainEntityOfPage: `${SITE_URL}${currentPath}`,
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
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
            name: article.title,
            item: `${SITE_URL}${currentPath}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
        }}
      />

      <header className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <nav
          aria-label={t.navbar.navAriaLabel}
          className="max-w-5xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-[#D9D7D0]/60 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 flex items-center justify-between gap-4"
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

          <div className="flex items-center gap-2.5">
            <Link
              href={otherLocalePath}
              hrefLang={LOCALE_CONFIG[otherLocale].hrefLang}
              scroll={false}
              className="rounded-full border border-[#D9D7D0] px-3 py-1.5 text-xs font-semibold text-[#555553] hover:text-[#141414] hover:bg-[#F2F1ED] transition-colors"
            >
              {otherLocale.toUpperCase()}
            </Link>
            <Link
              href={homePath}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-2 text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {article.backToVilla}
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10 sm:py-14">
        <article className="max-w-5xl mx-auto flex flex-col gap-10">
          {/* Breadcrumb + Header */}
          <header className="max-w-3xl flex flex-col gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#555553]"
            >
              <Link href={homePath} className="hover:text-[#141414]">
                {article.homeBreadcrumb}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#141414] font-medium truncate">
                {article.title}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
              <span>{article.eyebrow}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#6B6253]">{article.readingTime}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.06] tracking-[-1px] text-[#141414] text-balance">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg leading-[28px] text-[#555553] text-pretty">
              {article.subtitle}
            </p>
          </header>

          {/* Hero Photo */}
          <div className="relative rounded-[28px] overflow-hidden aspect-[16/9] bg-[#EFEEEA] border border-[#D9D7D0]/50 shadow-sm">
            <Image
              src={article.heroImage}
              alt={article.heroImageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 border-b border-[#D9D7D0]">
            {article.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[20px] bg-white border border-[#D9D7D0]/60 p-4 flex flex-col gap-1"
              >
                <span className="text-xs font-medium text-[#6B6253]">
                  {fact.label}
                </span>
                <span className="font-display text-2xl text-[#141414] tabular-nums">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>

          {/* Editorial Sections */}
          <div className="max-w-3xl flex flex-col gap-10">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex flex-col gap-4"
              >
                <h2 className="font-display text-3xl sm:text-4xl text-[#141414] tracking-[-0.5px] text-balance">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[27px] text-[#555553] text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-1 space-y-2.5 rounded-[20px] bg-white border border-[#D9D7D0]/60 p-5 sm:p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-[23px] text-[#141414]"
                      >
                        <Check
                          className="w-4 h-4 mt-1 text-[#795900] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Guide Link */}
          <div className="pt-4">
            <Link
              href={relatedPath}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141414] underline underline-offset-4 decoration-[#E2B44F] hover:opacity-80 transition-opacity"
            >
              <span>{article.relatedGuideLabel}</span>
            </Link>
          </div>

          {/* Conversion CTA Card */}
          <section className="rounded-[28px] bg-[#141414] text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl flex flex-col gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                {SITE_NAME} · Cabo Matapalo
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-white text-balance">
                {article.ctaTitle}
              </h2>
              <p className="text-sm sm:text-base leading-[24px] text-white/80 text-pretty">
                {article.ctaDescription}
              </p>
            </div>
            <Link
              href={`${homePath}#tarifs`}
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#141414] px-6 py-3.5 text-sm font-medium hover:bg-[#F2F1ED] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{article.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>

      <footer className="bg-white border-t border-[#D9D7D0]/60 py-8 px-4 sm:px-6 mt-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#555553]">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={homePath}
              className="inline-flex items-center gap-2 font-semibold text-[#141414]"
            >
              <Image
                src={LOGO_IMAGE_PATH}
                alt=""
                width={36}
                height={36}
                sizes="36px"
                className="w-9 h-9 object-contain shrink-0"
              />
              <span>{SITE_NAME}</span>
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#141414]"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="hover:text-[#141414] tabular-nums"
            >
              {CONTACT_PHONE}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link href={legalPaths.privacy} className="hover:text-[#141414]">
              {t.footer.privacy}
            </Link>
            <Link href={legalPaths.terms} className="hover:text-[#141414]">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
