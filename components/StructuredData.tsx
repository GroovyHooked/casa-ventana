import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LOCALE_CONFIG,
  LOGO_IMAGE_PATH,
  OG_IMAGE_PATH,
  PROPERTY_GEO,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site-config';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import { getFaqItems } from '@/lib/villa-data';

const SCHEMA_IMAGES = [
  `${SITE_URL}${OG_IMAGE_PATH}`,
  `${SITE_URL}/images/gallery/villa-crepuscule-jardin.jpg`,
  `${SITE_URL}/images/gallery/piscine-horizon-pacifique.jpg`,
  `${SITE_URL}/images/gallery/vue-aerienne-jungle-ocean.jpg`,
  `${SITE_URL}/images/gallery/suite-principale-vue-mer-terrasse.jpg`,
  `${SITE_URL}/images/gallery/suite-etage-vue-ocean.jpg`,
  `${SITE_URL}/images/gallery/chambre-principale-jour.jpg`,
  `${SITE_URL}/images/gallery/grand-salon-canape-lin.jpg`,
];

export default function StructuredData({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale];
  const config = LOCALE_CONFIG[locale];
  const faqItems = getFaqItems(locale);
  const pageUrl = `${SITE_URL}${config.path}`;

  const amenities =
    locale === 'en'
      ? [
          'Eco-friendly Infinity Pool (hydrogen peroxide, chlorine-free)',
          'Ocean View',
          'Rainforest View',
          'Solar Powered Off-Grid Estate',
          'Pure Deep-Well Water',
          'Chicken Coop with Fresh Daily Eggs (Free-Range)',
          'Seasonal Fruit, Vegetable & Herb Garden',
          'Private Terrace & Ocean-View Balcony',
          'Fully Equipped Open Kitchen',
          'Private Fridge & Coffee/Tea Station in Every Suite',
          'Daily Housekeeping',
          'Organic Linen Bedding',
          'Direct Access to Jungle Hiking Trails',
          'Local Concierge',
        ]
      : [
          'Piscine à débordement écologique (peroxyde d’hydrogène, sans chlore)',
          'Vue sur l’océan Pacifique',
          'Vue sur la forêt tropicale',
          'Autonomie solaire',
          'Puits d’eau pure',
          'Poulailler avec œufs frais quotidiens (plein air)',
          'Jardin de fruits, légumes et herbes de saison',
          'Terrasse privée et balcon vue océan',
          'Grande cuisine ouverte équipée',
          'Frigidaire privé et coin café/thé dans chaque suite',
          'Ménage quotidien',
          'Linge de maison en lin biologique',
          'Sentiers de randonnée au départ de la villa',
          'Conciergerie locale',
        ];

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VacationRental',
        '@id': `${SITE_URL}/#vacation-rental`,
        identifier: 'finca-ventanas-cabo-matapalo',
        name: SITE_NAME,
        additionalType: 'Villa',
        description: t.meta.description,
        url: pageUrl,
        inLanguage: config.htmlLang,
        logo: `${SITE_URL}${LOGO_IMAGE_PATH}`,
        image: SCHEMA_IMAGES,
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        priceRange: '$690 - $890 USD',
        knowsLanguage: ['en', 'fr', 'es'],
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            locale === 'en'
              ? 'Cabo Matapalo, Route 245 toward Carate'
              : 'Cabo Matapalo, route 245 vers Carate',
          addressLocality: 'Cabo Matapalo, Puerto Jiménez',
          addressRegion: 'Puntarenas',
          addressCountry: 'CR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: PROPERTY_GEO.latitude,
          longitude: PROPERTY_GEO.longitude,
        },
        containsPlace: {
          '@type': 'Accommodation',
          additionalType: 'EntirePlace',
          name:
            locale === 'en'
              ? 'Main Villa & Two-Story Private Casita'
              : 'Villa principale & Casita privée',
          numberOfBedrooms: 3,
          numberOfBathroomsTotal: 3,
          occupancy: {
            '@type': 'QuantitativeValue',
            maxValue: 6,
            unitCode: 'C62',
          },
          bed: [
            {
              '@type': 'BedDetails',
              typeOfBed: 'King',
              numberOfBeds: 2,
            },
            {
              '@type': 'BedDetails',
              typeOfBed: 'Queen',
              numberOfBeds: 1,
            },
          ],
          amenityFeature: amenities.map((name) => ({
            '@type': 'LocationFeatureSpecification',
            name,
            value: true,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: config.htmlLang,
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
      }}
    />
  );
}
