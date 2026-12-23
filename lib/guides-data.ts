import type { Metadata } from 'next';
import {
  GUIDE_PATHS,
  LOCALE_CONFIG,
  SITE_NAME,
  SITE_URL,
  type GuideSlugKey,
} from './site-config';
import type { Locale } from './translations';

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  key: GuideSlugKey;
  eyebrow: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroImageAlt: string;
  readingTime: string;
  updatedAt: string;
  keyFacts: { label: string; value: string }[];
  sections: GuideSection[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
  relatedGuideLabel: string;
  backToVilla: string;
  homeBreadcrumb: string;
}

const GUIDES_BY_LOCALE: Record<Locale, Record<GuideSlugKey, GuideArticle>> = {
  en: {
    osa: {
      key: 'osa',
      eyebrow: 'Destination Guide · Osa Peninsula, Costa Rica',
      title: 'Cabo Matapalo, Corcovado & Osa Peninsula Wildlife Guide',
      subtitle:
        'Where primary rainforest meets empty Pacific surf breaks. Discover the best seasons, wildlife encounters, beaches, and day trips around Finca Ventanas.',
      metaTitle:
        'Cabo Matapalo & Corcovado Guide | Osa Peninsula | Finca Ventanas',
      metaDescription:
        'Plan your Osa Peninsula stay near Corcovado National Park: Cabo Matapalo surf beaches, four monkey species, August–October humpback whales, and best seasons.',
      heroImage: '/images/gallery/vue-aerienne-cote-pacifique.jpg',
      heroImageAlt:
        'Aerial view of Cabo Matapalo coastline where primary Osa Peninsula rainforest meets the Pacific Ocean',
      readingTime: '5 min read',
      updatedAt: '2026-12-01',
      keyFacts: [
        { label: 'Surf beaches', value: '10 min drive' },
        { label: 'Corcovado Park', value: '30 min drive' },
        { label: 'Whale season', value: 'Aug to Oct' },
        { label: 'Villa elevation', value: '1,100 ft' },
      ],
      sections: [
        {
          id: 'why-cabo-matapalo',
          heading: 'Why stay in Cabo Matapalo on the Osa Peninsula?',
          paragraphs: [
            'At the southern tip of Costa Rica’s Osa Peninsula, Cabo Matapalo offers a rare balance that larger resort towns cannot replicate: untouched primary rainforest, world-class Pacific point breaks, and complete tranquility.',
            'Unlike the busier northern Matapalo beach near Manuel Antonio, Cabo Matapalo sits on Route 245 south of Puerto Jiménez, just 30 minutes from the gateway to Corcovado National Park. Perched at 1,100 feet above the ocean, Finca Ventanas enjoys a steady sea breeze all day while keeping you minutes from the coast.',
          ],
        },
        {
          id: 'corcovado-national-park',
          heading: 'Exploring Corcovado National Park (30 minutes away)',
          paragraphs: [
            'Widely celebrated as one of the most biologically intense places on Earth, Corcovado National Park shelters scarlet macaws, Baird’s tapirs, anteaters, sloths, and towering old-growth trees. Staying in Cabo Matapalo lets you set out early with a certified local guide and return in the afternoon to the quiet of a private infinity pool.',
          ],
          bullets: [
            'Book certified naturalist guides and park permits in advance, especially between December and April.',
            'Pair a morning guided hike toward Carate or La Leona with a relaxed sunset back on the villa terrace.',
            'Right from Finca Ventanas, private forest trails also start directly outside the door for effortless morning walks.',
          ],
        },
        {
          id: 'surf-and-beaches',
          heading: 'Cabo Matapalo surf beaches & wild Pacific coves',
          paragraphs: [
            'Ten minutes down the hill from Finca Ventanas, the coastline opens onto raw, uncrowded beaches backed by palms and scarlet macaws. Whether you are paddling out on clean right-hand point breaks or walking miles of wild sand, the ocean here feels worlds away from commercial beach hubs.',
          ],
          bullets: [
            'Consistent Pacific swell suited to surfers and ocean lovers year-round.',
            'Wild sandy stretches ideal for sunrise walks, tide-pool exploring, and quiet swims.',
            'Return uphill to 1,100 feet where the ocean breeze keeps the great room and infinity pool cool.',
          ],
        },
        {
          id: 'wildlife-and-seasons',
          heading: 'Wildlife calendar: monkeys year-round & humpback whales',
          paragraphs: [
            'You do not have to leave the terrace to experience Osa Peninsula biodiversity. All four of Costa Rica’s monkey species (howler, white-faced capuchin, spider, and squirrel monkeys) move through the canopy around Finca Ventanas alongside toucans, parrots, and coatis.',
            'Choosing your travel dates comes down to the atmosphere you love most:',
          ],
          bullets: [
            'High Season (December – April): Dry, sunny days, calm morning skies, and golden Pacific sunsets. 3-night minimum stay at $890 USD/night.',
            'Green Season (May – November): Lush emerald rainforest, quieter beaches, and passing afternoon showers. 3-night minimum stay at $690 USD/night.',
            'Humpback Whale Migration (August – October): Southern hemisphere humpback whales travel along the Pacific coast right off Cabo Matapalo and Golfo Dulce.',
          ],
        },
      ],
      ctaTitle: 'Make Finca Ventanas your private Osa Peninsula base',
      ctaDescription:
        'Entire private estate for up to 6 guests: 1 main villa master suite, 2 independent casita suites, ocean-view infinity pool, off-grid solar power, and local concierge.',
      ctaLabel: 'Explore the villa & check dates',
      relatedGuideLabel: 'Read next: How to get to Cabo Matapalo from San José →',
      backToVilla: 'Back to Finca Ventanas',
      homeBreadcrumb: 'Home',
    },
    access: {
      key: 'access',
      eyebrow: 'Travel Logistics · San José (SJO) → Cabo Matapalo',
      title: 'How to Get to Cabo Matapalo & the Osa Peninsula',
      subtitle:
        'Everything you need to plan a smooth arrival at Finca Ventanas: domestic flights to Puerto Jiménez, Route 245 road conditions, 4x4 rentals, and grocery stops.',
      metaTitle:
        'Getting to Cabo Matapalo (SJO → Puerto Jiménez & 4x4) | Finca Ventanas',
      metaDescription:
        'How to reach Cabo Matapalo on Costa Rica’s Osa Peninsula: 45-minute flights from San José (SJO) to Puerto Jiménez, 6–7h scenic drive, 4x4 tips, and groceries.',
      heroImage: '/images/gallery/vue-aerienne-jungle-ocean.jpg',
      heroImageAlt:
        'High-altitude aerial view of Finca Ventanas perched between rainforest and the Pacific Ocean in Cabo Matapalo',
      readingTime: '4 min read',
      updatedAt: '2026-12-01',
      keyFacts: [
        { label: 'Domestic flight', value: '< 45 min (SJO → PJM)' },
        { label: 'Puerto Jiménez → Villa', value: '~40 min (Route 245)' },
        { label: 'Scenic drive', value: '6–7 hrs from SJO' },
        { label: 'Recommended car', value: '4x4 SUV' },
      ],
      sections: [
        {
          id: 'by-air',
          heading: 'Option 1 (Recommended): Fly from San José (SJO) to Puerto Jiménez',
          paragraphs: [
            'The quickest and most memorable way to reach Cabo Matapalo is a short domestic flight of under 45 minutes from San José International Airport (SJO) to the Puerto Jiménez airstrip (PJM). The flight traces the Pacific coastline and sweeps over Golfo Dulce with dramatic views of the rainforest.',
            'Upon landing in Puerto Jiménez, a rental 4x4 can be delivered right to the airstrip, or our concierge can arrange a private local taxi straight to Finca Ventanas (roughly 40 minutes along Route 245 toward Carate).',
          ],
          bullets: [
            'Book domestic seats early during High Season (December – April), as regional aircraft have limited capacity.',
            'Check regional luggage weight allowances ahead of time if traveling with surfboards or extra bags.',
          ],
        },
        {
          id: 'by-road',
          heading: 'Option 2: Driving from San José via the South Pacific Coast',
          paragraphs: [
            'If you prefer a road trip through Costa Rica, the drive from San José to Puerto Jiménez takes roughly 6 to 7 hours via the Costanera Sur (South Pacific coast) or Pan-American Highway. From Puerto Jiménez, follow Route 245 south toward Carate for about 40 minutes to reach the entrance of Finca Ventanas in Cabo Matapalo.',
          ],
          bullets: [
            'A 4x4 vehicle is strongly recommended for Route 245 and the hillside driveway, particularly during Green Season (May – November).',
            'Plan to arrive before dusk (around 5:30 PM year-round in Costa Rica) so you can drive the final jungle stretch in daylight.',
            'Contact our team before departure: our local caretaker shares exact turn-by-turn directions and up-to-date road conditions.',
          ],
        },
        {
          id: 'groceries-and-dining',
          heading: 'Groceries in Puerto Jiménez & dining around Cabo Matapalo',
          paragraphs: [
            'Because Cabo Matapalo is peacefully secluded, stopping in Puerto Jiménez on your way to the villa is the easiest way to stock the open kitchen and each suite’s private fridge.',
          ],
          bullets: [
            'On the estate, a chicken coop with free-range hens fed top-quality feed gives fresh eggs every morning, complemented by seasonal fruits, vegetables, and herbs from the garden.',
            'BM Supermarket in Puerto Jiménez is well stocked with fresh produce, coffee, wines, and everyday staples.',
            'Prefer to arrive light? For an additional fee, our concierge can shop and deliver your groceries directly to the villa before check-in.',
            'Several nearby Cabo Matapalo lodges serve breakfast, lunch, and dinner by reservation, with no need to drive back into town.',
            'A private in-villa chef can also be arranged on request for effortless evenings overlooking the canopy.',
          ],
        },
      ],
      ctaTitle: 'Need help coordinating your arrival?',
      ctaDescription:
        'From Puerto Jiménez airstrip transfers to pre-stocked groceries and local road updates, our concierge helps tailor every detail of your Cabo Matapalo stay.',
      ctaLabel: 'Check villa availability & plan arrival',
      relatedGuideLabel:
        'Read next: Cabo Matapalo, Corcovado & Osa Peninsula Wildlife Guide →',
      backToVilla: 'Back to Finca Ventanas',
      homeBreadcrumb: 'Home',
    },
  },
  fr: {
    osa: {
      key: 'osa',
      eyebrow: 'Guide Destination · Péninsule d’Osa, Costa Rica',
      title: 'Cabo Matapalo, Corcovado & Faune de la Péninsule d’Osa',
      subtitle:
        'Là où la forêt primaire rejoint les vagues sauvages du Pacifique : saisons idéales, observation des animaux, plages de surf et excursions autour de Finca Ventanas.',
      metaTitle:
        'Guide Cabo Matapalo & Corcovado | Péninsule d’Osa | Finca Ventanas',
      metaDescription:
        'Préparez votre séjour sur la péninsule d’Osa près du parc national de Corcovado : plages de surf à Cabo Matapalo, 4 espèces de singes, baleines d’août à octobre.',
      heroImage: '/images/gallery/vue-aerienne-cote-pacifique.jpg',
      heroImageAlt:
        'Vue aérienne du littoral de Cabo Matapalo où la forêt tropicale de la péninsule d’Osa rejoint l’océan Pacifique',
      readingTime: '5 min de lecture',
      updatedAt: '2026-12-01',
      keyFacts: [
        { label: 'Plages de surf', value: '10 min en voiture' },
        { label: 'Parc Corcovado', value: '30 min en voiture' },
        { label: 'Baleines à bosse', value: 'Août à octobre' },
        { label: 'Altitude villa', value: '335 m' },
      ],
      sections: [
        {
          id: 'why-cabo-matapalo',
          heading: 'Pourquoi séjourner à Cabo Matapalo sur la péninsule d’Osa ?',
          paragraphs: [
            'À l’extrême sud de la péninsule d’Osa, Cabo Matapalo offre un équilibre rare au Costa Rica : forêt tropicale primaire intacte, plages sauvages réputées pour le surf et calme absolu loin des stations balnéaires.',
            'À ne pas confondre avec la plage de Matapalo près de Manuel Antonio, Cabo Matapalo se trouve sur la route 245 au sud de Puerto Jiménez, à 30 minutes seulement des portes du parc national de Corcovado. Perchée à 335 m d’altitude, Finca Ventanas profite d’une brise océanique constante toute la journée tout en restant à quelques minutes de l’océan.',
          ],
        },
        {
          id: 'corcovado-national-park',
          heading: 'Découvrir le parc national de Corcovado (à 30 minutes)',
          paragraphs: [
            'Reconnu comme l’un des sanctuaires les plus riches en biodiversité de la planète, le parc national de Corcovado abrite aras rouges, tapirs, paresseux, fourmiliers et arbres géants. Loger à Cabo Matapalo permet de partir tôt le matin avec un guide naturaliste certifié et de retrouver l’après-midi le calme de votre piscine à débordement.',
          ],
          bullets: [
            'Réservez votre guide certifié et vos accès au parc à l’avance, surtout en Haute Saison (décembre à avril).',
            'Combinez une randonnée matinale vers Carate ou La Leona avec un coucher de soleil face au Pacifique sur la terrasse.',
            'Des sentiers de forêt partent aussi directement de la porte de Finca Ventanas pour marcher dès le lever du jour.',
          ],
        },
        {
          id: 'surf-and-beaches',
          heading: 'Plages sauvages et spots de surf de Cabo Matapalo',
          paragraphs: [
            'À 10 minutes en voiture sous la villa, le littoral dévoile des plages sauvages bordées de palmiers et survolées par les aras. Que vous veniez surfer des vagues réputées ou marcher sur des kilomètres de sable désert, la côte Pacifique de la péninsule d’Osa reste d’une authenticité rare.',
          ],
          bullets: [
            'Houle Pacifique régulière appréciée des surfeurs tout au long de l’année.',
            'Plages préservées idéales pour les balades au lever du soleil et les baignades au calme.',
            'Retour en altitude à 335 m pour profiter de la fraîcheur naturelle de la brise et de la piscine.',
          ],
        },
        {
          id: 'wildlife-and-seasons',
          heading: 'Faune sauvage & calendrier des saisons (singes et baleines)',
          paragraphs: [
            'Depuis la terrasse de Finca Ventanas, la biodiversité de la péninsule d’Osa est omniprésente : les quatre espèces de singes du Costa Rica (hurleurs, capucins, atèles et saïmiris) évoluent dans la canopée aux côtés des toucans, perroquets et pizotes.',
            'Chaque saison offre une expérience distincte :',
          ],
          bullets: [
            'Haute Saison (décembre – avril) : saison sèche, ciel lumineux et couchers de soleil dorés sur le Pacifique. 3 nuits minimum à 890 $ USD/nuit.',
            'Saison Verte (mai – novembre) : forêt luxuriante, calme absolu et averses tropicales rafraîchissantes. 3 nuits minimum à 690 $ USD/nuit.',
            'Migration des baleines à bosse (août – octobre) : les baleines longent la côte Pacifique au large de Cabo Matapalo et du Golfo Dulce.',
          ],
        },
      ],
      ctaTitle: 'Faites de Finca Ventanas votre refuge sur la péninsule d’Osa',
      ctaDescription:
        'Location privative entière pour 6 voyageurs : 1 master suite dans la villa principale, 2 suites indépendantes dans la casita, piscine vue océan, autonomie solaire et conciergerie locale.',
      ctaLabel: 'Découvrir la villa & vérifier les dates',
      relatedGuideLabel:
        'Lire aussi : Comment rejoindre Cabo Matapalo depuis San José →',
      backToVilla: 'Retour à Finca Ventanas',
      homeBreadcrumb: 'Accueil',
    },
    access: {
      key: 'access',
      eyebrow: 'Accès & Logistique · San José (SJO) → Cabo Matapalo',
      title: 'Comment aller à Cabo Matapalo et sur la Péninsule d’Osa',
      subtitle:
        'Tout pour organiser sereinement votre arrivée à Finca Ventanas : vol intérieur vers Puerto Jiménez, route 245, location de 4x4 et ravitaillement.',
      metaTitle:
        'Accès Cabo Matapalo (Vol San José → Puerto Jiménez & 4x4) | Finca Ventanas',
      metaDescription:
        'Comment rejoindre Cabo Matapalo sur la péninsule d’Osa (Costa Rica) : vol de 45 min depuis San José (SJO) vers Puerto Jiménez, trajet en 4x4 sur la route 245 et courses.',
      heroImage: '/images/gallery/vue-aerienne-jungle-ocean.jpg',
      heroImageAlt:
        'Vue aérienne de Finca Ventanas nichée entre la jungle et l’océan Pacifique à Cabo Matapalo, péninsule d’Osa',
      readingTime: '4 min de lecture',
      updatedAt: '2026-12-01',
      keyFacts: [
        { label: 'Vol intérieur', value: '< 45 min (SJO → PJM)' },
        { label: 'Puerto Jiménez → Villa', value: '~40 min (Route 245)' },
        { label: 'Par la route', value: '6 à 7 h depuis SJO' },
        { label: 'Véhicule conseillé', value: '4x4' },
      ],
      sections: [
        {
          id: 'by-air',
          heading: 'Option 1 (Recommandée) : Vol San José (SJO) → Puerto Jiménez',
          paragraphs: [
            'Le moyen le plus simple et le plus rapide pour rejoindre Cabo Matapalo est un vol intérieur de moins de 45 minutes depuis l’aéroport international de San José (SJO) jusqu’à l’aérodrome de Puerto Jiménez (PJM), avec des vues spectaculaires sur la côte Pacifique et le Golfo Dulce.',
            'À votre arrivée sur la piste de Puerto Jiménez, un véhicule 4x4 de location peut vous être remis sur place, ou un taxi réservé par notre conciergerie vous conduit directement jusqu’à Finca Ventanas (environ 40 minutes sur la route 245 en direction de Carate).',
          ],
          bullets: [
            'Réservez vos billets intérieurs à l’avance en Haute Saison (décembre – avril), les appareils régionaux ayant un nombre limité de sièges.',
            'Vérifiez la franchise bagages de la compagnie domestique si vous voyagez avec des planches de surf ou des valises volumineuses.',
          ],
        },
        {
          id: 'by-road',
          heading: 'Option 2 : Rejoindre la péninsule d’Osa par la route',
          paragraphs: [
            'Pour les amateurs d’itinéraires routiers, comptez 6 à 7 heures de route depuis San José via l’autoroute panaméricaine et la côte Pacifique Sud jusqu’à Puerto Jiménez. Suivez ensuite la route 245 vers Carate pendant environ 40 minutes pour atteindre l’entrée de Finca Ventanas à Cabo Matapalo.',
          ],
          bullets: [
            'Un véhicule 4x4 est vivement recommandé sur la route 245 et l’accès à la propriété, surtout en Saison Verte (mai – novembre).',
            'Prévoyez d’arriver avant la tombée de la nuit (vers 17h30 toute l’année au Costa Rica) pour effectuer le dernier tronçon de jour.',
            'Contactez-nous avant votre départ : notre gardien vous envoie l’itinéraire précis et les dernières nouvelles sur l’état des routes.',
          ],
        },
        {
          id: 'groceries-and-dining',
          heading: 'Courses à Puerto Jiménez et tables autour de la villa',
          paragraphs: [
            'La villa étant nichée au calme dans la jungle, faire une halte à Puerto Jiménez avant de prendre la route 245 est la solution la plus pratique pour remplir la grande cuisine ouverte et le frigidaire privé de chaque suite.',
          ],
          bullets: [
            'Sur le domaine, un poulailler (poules élevées en plein air, nourriture de grande qualité) donne des œufs frais tous les matins, accompagnés des fruits, légumes et herbes du jardin selon la saison.',
            'Le supermarché BM de Puerto Jiménez est très bien achalandé en produits frais, fruits tropicaux, vins et produits essentiels.',
            'Sur demande et moyennant supplément, notre équipe peut préparer vos courses et les livrer directement à la villa avant votre arrivée.',
            'Plusieurs lodges voisins à Cabo Matapalo servent petit-déjeuner, déjeuner et dîner sur réservation, sans reprendre la route de la ville.',
            'Un service de chef privé à domicile est également disponible sur demande pour vos dîners face à la canopée.',
          ],
        },
      ],
      ctaTitle: 'Besoin d’aide pour organiser votre arrivée ?',
      ctaDescription:
        'Transfert depuis l’aérodrome de Puerto Jiménez, livraison de courses ou conseils sur l’état de la route 245 : notre conciergerie locale vous accompagne avant et pendant votre séjour.',
      ctaLabel: 'Vérifier les disponibilités & préparer mon arrivée',
      relatedGuideLabel:
        'Lire aussi : Guide Cabo Matapalo, Corcovado & Faune de la péninsule d’Osa →',
      backToVilla: 'Retour à Finca Ventanas',
      homeBreadcrumb: 'Accueil',
    },
  },
};

export function getGuideArticle(
  locale: Locale,
  key: GuideSlugKey
): GuideArticle {
  return GUIDES_BY_LOCALE[locale][key];
}

export function buildGuideMetadata(
  locale: Locale,
  key: GuideSlugKey
): Metadata {
  const article = getGuideArticle(locale, key);
  const config = LOCALE_CONFIG[locale];
  const canonical = GUIDE_PATHS[locale][key];

  return {
    metadataBase: new URL(SITE_URL),
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical,
      languages: {
        'en-US': GUIDE_PATHS.en[key],
        en: GUIDE_PATHS.en[key],
        fr: GUIDE_PATHS.fr[key],
        'x-default': GUIDE_PATHS.en[key],
      },
    },
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: SITE_NAME,
      title: article.metaTitle,
      description: article.metaDescription,
      locale: config.ogLocale,
      alternateLocale: [config.alternateOgLocale],
      publishedTime: article.updatedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: article.heroImage,
          width: 1024,
          height: 682,
          alt: article.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [
        {
          url: article.heroImage,
          alt: article.heroImageAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
