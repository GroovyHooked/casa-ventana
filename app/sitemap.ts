import type { MetadataRoute } from 'next';
import { LOCALES, OG_IMAGE_PATH, SITE_URL } from '@/lib/site-config';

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

  const alternates = {
    languages: {
      'en-US': `${SITE_URL}/en`,
      en: `${SITE_URL}/en`,
      fr: `${SITE_URL}/fr`,
      'x-default': `${SITE_URL}/en`,
    },
  };

  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 1,
    alternates,
    images: SITEMAP_IMAGES,
  }));
}
