import type { MetadataRoute } from 'next';
import {
  LEGAL_PATHS,
  LOCALES,
  OG_IMAGE_PATH,
  SITE_URL,
} from '@/lib/site-config';

const SITEMAP_IMAGES = [
  `${SITE_URL}${OG_IMAGE_PATH}`,
  `${SITE_URL}/images/gallery/villa-crepuscule-jardin.jpg`,
  `${SITE_URL}/images/gallery/piscine-horizon-pacifique.jpg`,
  `${SITE_URL}/images/gallery/vue-aerienne-jungle-ocean.jpg`,
  `${SITE_URL}/images/gallery/suite-principale-vue-mer-terrasse.jpg`,
  `${SITE_URL}/images/gallery/suite-etage-vue-ocean.jpg`,
  `${SITE_URL}/images/gallery/grand-salon-canape-lin.jpg`,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeAlternates = {
    languages: {
      'en-US': `${SITE_URL}/en`,
      en: `${SITE_URL}/en`,
      fr: `${SITE_URL}/fr`,
      'x-default': `${SITE_URL}/en`,
    },
  };

  const privacyAlternates = {
    languages: {
      'en-US': `${SITE_URL}${LEGAL_PATHS.en.privacy}`,
      en: `${SITE_URL}${LEGAL_PATHS.en.privacy}`,
      fr: `${SITE_URL}${LEGAL_PATHS.fr.privacy}`,
      'x-default': `${SITE_URL}${LEGAL_PATHS.en.privacy}`,
    },
  };

  const termsAlternates = {
    languages: {
      'en-US': `${SITE_URL}${LEGAL_PATHS.en.terms}`,
      en: `${SITE_URL}${LEGAL_PATHS.en.terms}`,
      fr: `${SITE_URL}${LEGAL_PATHS.fr.terms}`,
      'x-default': `${SITE_URL}${LEGAL_PATHS.en.terms}`,
    },
  };

  return [
    ...LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 1,
      alternates: homeAlternates,
      images: SITEMAP_IMAGES,
    })),
    {
      url: `${SITE_URL}${LEGAL_PATHS.en.privacy}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
      alternates: privacyAlternates,
    },
    {
      url: `${SITE_URL}${LEGAL_PATHS.fr.privacy}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
      alternates: privacyAlternates,
    },
    {
      url: `${SITE_URL}${LEGAL_PATHS.en.terms}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
      alternates: termsAlternates,
    },
    {
      url: `${SITE_URL}${LEGAL_PATHS.fr.terms}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
      alternates: termsAlternates,
    },
  ];
}
