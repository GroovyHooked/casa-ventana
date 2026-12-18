import type { Metadata } from 'next';
import {
  LEGAL_PATHS,
  LOCALE_CONFIG,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from './site-config';
import { TRANSLATIONS, type Locale } from './translations';

export type LegalPageKind = 'privacy' | 'terms';

export function buildLegalMetadata(
  locale: Locale,
  kind: LegalPageKind
): Metadata {
  const t = TRANSLATIONS[locale];
  const config = LOCALE_CONFIG[locale];
  const canonical = LEGAL_PATHS[locale][kind];
  const title =
    kind === 'privacy'
      ? t.legalPages.privacyMetaTitle
      : t.legalPages.termsMetaTitle;
  const description =
    kind === 'privacy'
      ? t.legalPages.privacyMetaDescription
      : t.legalPages.termsMetaDescription;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'en-US': LEGAL_PATHS.en[kind],
        en: LEGAL_PATHS.en[kind],
        fr: LEGAL_PATHS.fr[kind],
        'x-default': LEGAL_PATHS.en[kind],
      },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      locale: config.ogLocale,
      alternateLocale: [config.alternateOgLocale],
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: t.meta.ogImageAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
