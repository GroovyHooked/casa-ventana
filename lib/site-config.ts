import type { Locale } from './translations';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://fincaventanas.com'
).replace(/\/+$/, '');

export const SITE_NAME = 'Finca Ventanas';
export const CONTACT_EMAIL = 'concierge@fincaventanas.com';
export const CONTACT_PHONE = '+506 2777 0148';
export const CONTACT_PHONE_HREF = 'tel:+50627770148';
export const BOOKING_REF_PREFIX = 'FV';
export const OG_IMAGE_PATH = '/images/og-finca-ventanas.jpg';
export const LOGO_IMAGE_PATH = '/images/logo-finca-ventanas.png';

// Approximate coordinates for Cabo Matapalo, Osa Peninsula (fine-tune with exact property GPS)
export const PROPERTY_GEO = {
  latitude: 8.382,
  longitude: -83.285,
} as const;

export const LEGAL_PATHS: Record<Locale, { privacy: string; terms: string }> = {
  en: {
    privacy: '/en/privacy',
    terms: '/en/terms',
  },
  fr: {
    privacy: '/fr/confidentialite',
    terms: '/fr/conditions',
  },
};

export type GuideSlugKey = 'osa' | 'access';

export const GUIDE_PATHS: Record<Locale, Record<GuideSlugKey, string>> = {
  en: {
    osa: '/en/osa-peninsula-corcovado',
    access: '/en/getting-to-cabo-matapalo',
  },
  fr: {
    osa: '/fr/peninsule-osa-corcovado',
    access: '/fr/acces-cabo-matapalo',
  },
};

export const LOCALES: readonly Locale[] = ['en', 'fr'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

export function isValidLocale(value: string): value is Locale {
  return value === 'en' || value === 'fr';
}

export const LOCALE_CONFIG: Record<
  Locale,
  {
    htmlLang: string;
    ogLocale: string;
    alternateOgLocale: string;
    hrefLang: string;
    path: `/${Locale}`;
  }
> = {
  en: {
    htmlLang: 'en-US',
    ogLocale: 'en_US',
    alternateOgLocale: 'fr_FR',
    hrefLang: 'en-US',
    path: '/en',
  },
  fr: {
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    alternateOgLocale: 'en_US',
    hrefLang: 'fr',
    path: '/fr',
  },
};
