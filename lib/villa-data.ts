import type { Locale } from './translations';

export interface RoomItem {
  id: 'suite-ocean' | 'chambre-canopee' | 'pavillon-piscine';
  indexLabel: string;
  levelLabel: string;
  name: string;
  viewLabel: string;
  shortDescription: string;
  longDescription: string;
  capacity: string;
  surface: string;
  bedding: string;
  highlight: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory = 'exterieurs' | 'interieurs' | 'domaine';

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  category?: GalleryCategory;
  orientation?: 'landscape' | 'portrait';
}

export interface VillaStat {
  label: string;
  value: string;
  detail: string;
}

export interface CommonSpace {
  id: string;
  number: string;
  title: string;
  dimensions: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface WellnessPillar {
  id: 'souffle' | 'faune' | 'autonomie';
  step: string;
  title: string;
  description: string;
}

export interface CulinaryMoment {
  time: string;
  title: string;
  detail: string;
}

export interface SeasonalRate {
  season: string;
  period: string;
  ratePerNight: number;
  minStay: string;
  note: string;
}

const VILLA_STATS_BY_LOCALE: Record<Locale, VillaStat[]> = {
  fr: [
    { label: 'Chambres indépendantes', value: '03', detail: '1 principale · 2 supplémentaires' },
    { label: 'Premières plages', value: '5–10 min', detail: 'En voiture · Vue océan & piscine' },
    { label: 'Énergie & Eau', value: '100 %', detail: 'Panneaux solaires & eau de puits pure' },
    { label: 'Localisation', value: 'Matapalo', detail: 'Puntarenas · Parc protégé voisin' },
  ],
  en: [
    { label: 'Independent bedrooms', value: '03', detail: '1 primary · 2 additional' },
    { label: 'Nearest beaches', value: '5–10 min', detail: 'By car · Ocean & pool view' },
    { label: 'Power & Water', value: '100%', detail: 'Solar panels & pure well water' },
    { label: 'Location', value: 'Matapalo', detail: 'Puntarenas · Neighboring reserve' },
  ],
};

const ROOMS_BY_LOCALE: Record<Locale, RoomItem[]> = {
  fr: [
    {
      id: 'suite-ocean',
      indexLabel: 'Chambre principale',
      levelLabel: 'Vue océan · Grande salle de bain & indépendance',
      name: 'Suite Principale',
      viewLabel: 'Vue océan',
      shortDescription:
        'Chambre principale spacieuse face à l’océan avec grande salle de bain, grande douche, frigidaire et coin café/thé.',
      longDescription:
        'La chambre principale de Finca Ventanas s’ouvre face à l’océan Pacifique dans une brise permanente. Elle dispose d’une grande salle de bain avec grande douche, d’un frigidaire privé et de tout le nécessaire pour préparer votre café ou votre thé en toute indépendance.',
      capacity: '2 voyageurs',
      surface: '42 m²',
      bedding: 'Lit King-size en teck',
      highlight: 'Grande douche · Frigidaire · Café/Thé',
      specs: [
        'Grande salle de bain & grande douche',
        'Frigidaire privé',
        'Coin café & thé indépendant',
        'Brise naturelle & vue océan',
      ],
      image: '/images/gallery/suite-etage-vue-ocean.jpg',
      imageAlt: 'Suite Principale de Finca Ventanas avec lit king-size en teck et vue sur l’océan',
    },
    {
      id: 'chambre-canopee',
      indexLabel: 'Chambre supplémentaire 01',
      levelLabel: 'Côté forêt tropicale · Parc protégé voisin',
      name: 'Chambre Canopée',
      viewLabel: 'Forêt tropicale',
      shortDescription:
        'Chambre supplémentaire immergée dans la forêt tropicale avec grande salle de bain, grande douche, frigidaire et coin café/thé.',
      longDescription:
        'Immergée dans la forêt tropicale à la lisière du parc protégé, cette chambre supplémentaire offre une indépendance complète grâce à sa grande salle de bain avec grande douche, son frigidaire et son espace café et thé, bercée par une brise constante.',
      capacity: '2 voyageurs',
      surface: '34 m²',
      bedding: 'Lit Queen-size en cèdre',
      highlight: 'Grande douche · Frigidaire · Café/Thé',
      specs: [
        'Grande salle de bain & grande douche',
        'Frigidaire privé',
        'Coin café & thé indépendant',
        'Observation toucans & singes',
      ],
      image: '/images/gallery/chambre-principale-jour.jpg',
      imageAlt: 'Chambre Canopée entourée par la forêt tropicale de Matapalo',
    },
    {
      id: 'pavillon-piscine',
      indexLabel: 'Chambre supplémentaire 02',
      levelLabel: 'Bord de piscine · Accès indépendant',
      name: 'Pavillon Piscine',
      viewLabel: 'Piscine & Océan',
      shortDescription:
        'Seconde chambre supplémentaire au bord de la piscine avec grande salle de bain, grande douche, frigidaire et coin café/thé.',
      longDescription:
        'De plain-pied face à la piscine et à l’océan, cette seconde chambre supplémentaire garantit une parfaite autonomie : grande salle de bain avec grande douche, frigidaire privé et tout le nécessaire pour le café ou le thé dès le réveil.',
      capacity: '2 voyageurs',
      surface: '38 m²',
      bedding: 'King ou 2 lits simples',
      highlight: 'Grande douche · Frigidaire · Café/Thé',
      specs: [
        'Grande salle de bain & grande douche',
        'Frigidaire privé',
        'Coin café & thé indépendant',
        'Accès direct piscine',
      ],
      image: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
      imageAlt: 'Pavillon Piscine avec accès direct au deck en teck et à la piscine face à l’océan',
    },
  ],
  en: [
    {
      id: 'suite-ocean',
      indexLabel: 'Primary bedroom',
      levelLabel: 'Ocean view · Spacious bath & independence',
      name: 'Primary Suite',
      viewLabel: 'Ocean view',
      shortDescription:
        'Spacious ocean-facing primary suite with a large bathroom, walk-in shower, private fridge, and coffee/tea station.',
      longDescription:
        'Finca Ventanas’s primary suite opens directly toward the Pacific Ocean in a constant natural breeze. It features a spacious bathroom with a large walk-in shower, a private fridge, and everything needed to prepare coffee or tea in complete independence.',
      capacity: '2 guests',
      surface: '42 m²',
      bedding: 'Teak King-size bed',
      highlight: 'Walk-in shower · Fridge · Coffee/Tea',
      specs: [
        'Spacious bathroom & walk-in shower',
        'Private fridge',
        'Independent coffee & tea station',
        'Natural breeze & ocean view',
      ],
      image: '/images/gallery/suite-etage-vue-ocean.jpg',
      imageAlt: 'Finca Ventanas Primary Suite with teak king-size bed and ocean view',
    },
    {
      id: 'chambre-canopee',
      indexLabel: 'Additional bedroom 01',
      levelLabel: 'Rainforest side · Neighboring protected reserve',
      name: 'Canopy Bedroom',
      viewLabel: 'Rainforest',
      shortDescription:
        'Additional bedroom immersed in the rainforest with a spacious bathroom, large shower, fridge, and coffee/tea station.',
      longDescription:
        'Immersed in the rainforest on the edge of the protected reserve, this additional bedroom offers complete independence with a spacious bathroom and large shower, private fridge, and coffee and tea corner, cooled by a steady breeze.',
      capacity: '2 guests',
      surface: '34 m²',
      bedding: 'Cedar Queen-size bed',
      highlight: 'Walk-in shower · Fridge · Coffee/Tea',
      specs: [
        'Spacious bathroom & walk-in shower',
        'Private fridge',
        'Independent coffee & tea station',
        'Toucan & monkey watching',
      ],
      image: '/images/gallery/chambre-principale-jour.jpg',
      imageAlt: 'Canopy Bedroom surrounded by the tropical rainforest of Matapalo',
    },
    {
      id: 'pavillon-piscine',
      indexLabel: 'Additional bedroom 02',
      levelLabel: 'Poolside · Independent access',
      name: 'Pool Pavilion',
      viewLabel: 'Pool & Ocean',
      shortDescription:
        'Second additional bedroom right by the pool with a spacious bathroom, large shower, fridge, and coffee/tea station.',
      longDescription:
        'Single-level living facing the pool and the ocean, this second additional bedroom ensures complete autonomy: a spacious bathroom with a large shower, private fridge, and everything for fresh coffee or tea as soon as you wake.',
      capacity: '2 guests',
      surface: '38 m²',
      bedding: 'King or 2 twin beds',
      highlight: 'Walk-in shower · Fridge · Coffee/Tea',
      specs: [
        'Spacious bathroom & walk-in shower',
        'Private fridge',
        'Independent coffee & tea station',
        'Direct pool access',
      ],
      image: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
      imageAlt: 'Pool Pavilion with direct access to the teak deck and ocean-facing pool',
    },
  ],
};

const COMMON_SPACES_BY_LOCALE: Record<Locale, CommonSpace[]> = {
  fr: [
    {
      id: 'grand-salon',
      number: '01',
      title: 'Grand Salon Traversant',
      dimensions: '85 m² · Brise permanente',
      description:
        'Salon ouvert parcouru par une petite brise constante pour ne jamais avoir chaud, avec cuisine équipée et vue sur la canopée.',
      image: '/images/gallery/grand-salon-canape-lin.jpg',
      imageAlt: 'Grand salon ouvert en lin et teck avec salle à manger et vue sur le jardin',
    },
    {
      id: 'piscine-debordement',
      number: '02',
      title: 'Piscine & Vue Océan',
      dimensions: '14 m × 4 m · Face au Pacifique',
      description:
        'Piscine avec vue sur l’océan, transats en teck et poste d’observation privilégié sur les toucans, singes, pizotes et perroquets.',
      image: '/images/gallery/piscine-horizon-pacifique.jpg',
      imageAlt: 'Piscine à débordement et terrasse en teck face à l’océan Pacifique',
    },
  ],
  en: [
    {
      id: 'grand-salon',
      number: '01',
      title: 'Breezy Great Room',
      dimensions: '85 m² · Constant breeze',
      description:
        'Open living room crossed by a steady gentle breeze so you never feel hot, with an equipped kitchen and canopy views.',
      image: '/images/gallery/grand-salon-canape-lin.jpg',
      imageAlt: 'Open-plan living room in linen and teak with dining area and garden view',
    },
    {
      id: 'piscine-debordement',
      number: '02',
      title: 'Infinity Pool & Ocean View',
      dimensions: '14 m × 4 m · Facing the Pacific',
      description:
        'Ocean-view infinity pool with teak loungers and a front-row perch for spotting toucans, monkeys, coatis, and parrots.',
      image: '/images/gallery/piscine-horizon-pacifique.jpg',
      imageAlt: 'Infinity pool and teak terrace overlooking the Pacific Ocean',
    },
  ],
};

const WELLNESS_PILLARS_BY_LOCALE: Record<Locale, WellnessPillar[]> = {
  fr: [
    {
      id: 'souffle',
      step: '01 — Brise naturelle & climat idéal',
      title: 'Brise naturelle & climat idéal',
      description:
        'Une petite brise traverse continuellement la maison pour ne jamais avoir chaud, offrant un climat idéal tout au long des vacances.',
    },
    {
      id: 'faune',
      step: '02 — Faune & parc protégé',
      title: 'Faune & parc protégé',
      description:
        'Juste à côté d’un parc protégé, observez toucans, singes, pizotes et perroquets évoluer librement directement depuis la maison.',
    },
    {
      id: 'autonomie',
      step: '03 — Solaire & eau de puits pure',
      title: 'Solaire & eau de puits pure',
      description:
        'La villa est alimentée par son propre système de panneaux solaires et dispose d’un puits fournissant une eau extrêmement pure.',
    },
  ],
  en: [
    {
      id: 'souffle',
      step: '01 — Natural breeze & ideal climate',
      title: 'Natural breeze & ideal climate',
      description:
        'A gentle breeze flows continuously through the house so it never feels hot, offering an ideal climate throughout your stay.',
    },
    {
      id: 'faune',
      step: '02 — Wildlife & protected reserve',
      title: 'Wildlife & protected reserve',
      description:
        'Right next to a protected reserve, watch toucans, monkeys, coatis, and parrots roaming freely directly from the house.',
    },
    {
      id: 'autonomie',
      step: '03 — Solar power & pure well water',
      title: 'Solar power & pure well water',
      description:
        'The villa is powered by its own solar panel system and draws from a deep well providing exceptionally pure water.',
    },
  ],
};

const CULINARY_MOMENTS_BY_LOCALE: Record<Locale, CulinaryMoment[]> = {
  fr: [
    {
      time: 'Matin — En toute indépendance',
      title: 'Café ou thé dans votre suite',
      detail: 'Chaque chambre dispose de son propre frigidaire et de quoi préparer café ou thé à votre rythme.',
    },
    {
      time: 'Journée — À 5–10 min en voiture',
      title: 'Premières plages de Matapalo',
      detail: 'Rejoignez les plages sauvages en quelques minutes puis retrouvez la fraîcheur et la brise de la piscine.',
    },
    {
      time: 'Soirée — Lodges de haut standing',
      title: 'Cuisine de qualité à proximité',
      detail: 'Plusieurs lodges de haut standing entourent la maison pour dîner dehors quand vous n’avez pas envie de cuisiner.',
    },
  ],
  en: [
    {
      time: 'Morning — Complete independence',
      title: 'Coffee or tea in your suite',
      detail: 'Each bedroom includes its own fridge and everything needed to prepare coffee or tea at your own pace.',
    },
    {
      time: 'Daytime — 5–10 min by car',
      title: 'Matapalo’s wild beaches',
      detail: 'Reach untouched beaches in minutes, then return to the cool breeze and refreshing pool.',
    },
    {
      time: 'Evening — Upscale lodges',
      title: 'Quality dining nearby',
      detail: 'Several upscale lodges surround the property for dining out whenever you don’t feel like cooking.',
    },
  ],
};

const SEASONAL_RATES_BY_LOCALE: Record<Locale, SeasonalRate[]> = {
  fr: [
    {
      season: 'Haute Saison',
      period: 'Décembre — Avril',
      ratePerNight: 890,
      minStay: '5 nuits minimum',
      note: 'Saison sèche, couchers de soleil dorés sur le Pacifique.',
    },
    {
      season: 'Saison Verte',
      period: 'Mai — Novembre',
      ratePerNight: 690,
      minStay: '3 nuits minimum',
      note: 'Forêt luxuriante, brises fraîches et calme absolu.',
    },
  ],
  en: [
    {
      season: 'High Season',
      period: 'December — April',
      ratePerNight: 890,
      minStay: '5 nights minimum',
      note: 'Dry season, golden sunsets over the Pacific.',
    },
    {
      season: 'Green Season',
      period: 'May — November',
      ratePerNight: 690,
      minStay: '3 nights minimum',
      note: 'Lush rainforest, fresh breezes, and utter serenity.',
    },
  ],
};

const GALLERY_CATEGORIES_BY_LOCALE: Record<
  Locale,
  { id: 'all' | GalleryCategory; label: string }[]
> = {
  fr: [
    { id: 'all', label: 'Toutes les photos' },
    { id: 'exterieurs', label: 'Extérieurs & Piscine' },
    { id: 'interieurs', label: 'Intérieurs & Détails' },
    { id: 'domaine', label: 'Domaine & Alentours' },
  ],
  en: [
    { id: 'all', label: 'All photos' },
    { id: 'exterieurs', label: 'Exteriors & Pool' },
    { id: 'interieurs', label: 'Interiors & Details' },
    { id: 'domaine', label: 'Estate & Surroundings' },
  ],
};

interface BilingualGalleryPhoto {
  src: string;
  category: GalleryCategory;
  orientation: 'landscape' | 'portrait';
  fr: { alt: string; title: string; subtitle: string };
  en: { alt: string; title: string; subtitle: string };
}

const BILINGUAL_GALLERY_PHOTOS: BilingualGalleryPhoto[] = [
  {
    src: '/images/gallery/villa-crepuscule-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Façade de Finca Ventanas au crépuscule avec piscine à débordement et transats',
      title: 'La villa au crépuscule',
      subtitle: 'Piscine à débordement et façade illuminée face au jardin',
    },
    en: {
      alt: 'Finca Ventanas facade at dusk with infinity pool and loungers',
      title: 'The villa at dusk',
      subtitle: 'Infinity pool and illuminated facade facing the garden',
    },
  },
  {
    src: '/images/gallery/villa-jour-facade-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue d’ensemble en plein jour de Finca Ventanas, du rancho, de la casita et de la piscine',
      title: 'Vue d’ensemble en plein jour',
      subtitle: 'Villa principale, pavillon invité, rancho et bassin à débordement',
    },
    en: {
      alt: 'Full daytime view of Finca Ventanas, rancho, casita, and pool',
      title: 'Daytime overview',
      subtitle: 'Main villa, guest pavilion, rancho, and infinity pool',
    },
  },
  {
    src: '/images/gallery/villa-crepuscule-jardin.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Finca Ventanas et son jardin tropical à la tombée du jour avec le rancho éclairé',
      title: 'Jardin tropical & Rancho',
      subtitle: 'Espace barbecue et détente sous toit de palme à l’heure bleue',
    },
    en: {
      alt: 'Finca Ventanas and its tropical garden at twilight with lit rancho',
      title: 'Tropical garden & Rancho',
      subtitle: 'Barbecue and lounge area under a palm roof at blue hour',
    },
  },
  {
    src: '/images/gallery/entree-generale-palapa.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Entrée sous grande palapa en bois et végétation tropicale à Finca Ventanas',
      title: 'Arrivée sous la palapa',
      subtitle: 'Charpente en bois tropical et suspensions tressées',
    },
    en: {
      alt: 'Entrance under a grand wooden palapa and tropical foliage at Finca Ventanas',
      title: 'Arrival beneath the palapa',
      subtitle: 'Tropical timber framing and woven pendant lights',
    },
  },
  {
    src: '/images/gallery/entree-palapa-porte.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Porche d’entrée couvert menant à la porte monumentale en bois massif',
      title: 'Porche & porte en bois massif',
      subtitle: 'Passage abrité entre palmiers et plantes tropicales',
    },
    en: {
      alt: 'Covered entry porch leading to the monumental solid wood front door',
      title: 'Porch & solid wood door',
      subtitle: 'Sheltered walkway framed by palms and tropical plants',
    },
  },
  {
    src: '/images/gallery/entree-vue-traversante-ocean.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Perspective traversante depuis l’entrée vers l’océan Pacifique et les fauteuils en bois',
      title: 'La fenêtre sur le Pacifique',
      subtitle: 'Perspective traversante dès l’ouverture de la porte d’entrée',
    },
    en: {
      alt: 'Through-view from the entrance toward the Pacific Ocean and wooden armchairs',
      title: 'The window onto the Pacific',
      subtitle: 'Unbroken sightline the moment the front door opens',
    },
  },
  {
    src: '/images/gallery/chambre-principale-jour.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre principale lumineuse ouverte des deux côtés sur le jardin et la piscine',
      title: 'Suite principale — Lumière du jour',
      subtitle: 'Baies vitrées traversantes, tête de lit en teck et suspensions naturelles',
    },
    en: {
      alt: 'Sunlit bedroom open on both sides to the garden and pool',
      title: 'Canopy Suite — Daylight',
      subtitle: 'Dual-aspect glass doors, teak headboard, and natural pendants',
    },
  },
  {
    src: '/images/gallery/chambre-principale-soir.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre principale le soir avec éclairage chaleureux et banquette en rotin',
      title: 'Suite principale — Ambiance du soir',
      subtitle: 'Lumières chaudes, plafond en bois sombre et vue sur la canopée nocturne',
    },
    en: {
      alt: 'Bedroom at night with warm lighting and rattan bench',
      title: 'Canopy Suite — Evening glow',
      subtitle: 'Warm lighting, dark wood ceiling, and night canopy view',
    },
  },
  {
    src: '/images/gallery/detail-chambre-chevet.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Détail de la chambre avec table de chevet suspendue en teck et vase tropical',
      title: 'Matières naturelles & teck',
      subtitle: 'Chevet flottant, lampe artisanale et bois précieux',
    },
    en: {
      alt: 'Bedroom detail with floating teak nightstand and tropical vase',
      title: 'Natural materials & teak',
      subtitle: 'Floating nightstand, handcrafted lamp, and precious hardwood',
    },
  },
  {
    src: '/images/gallery/detail-chambre-banquette.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin lecture avec banquette en cannage et teck, masque sculpté et palmes séchées',
      title: 'Coin lecture & cannage',
      subtitle: 'Banquette en bois et rotin, artisanat local et textures organiques',
    },
    en: {
      alt: 'Reading nook with cane and teak bench, carved mask, and dried palms',
      title: 'Reading nook & cane work',
      subtitle: 'Wood and rattan bench, local crafts, and organic textures',
    },
  },
  {
    src: '/images/gallery/detail-decoration-heliconia.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Vase en terre cuite gravé garni d’héliconias et de fleurs tropicales rouges',
      title: 'Flore & artisanat du Costa Rica',
      subtitle: 'Céramique gravée et bouquets d’héliconias cueillis sur le domaine',
    },
    en: {
      alt: 'Engraved terracotta vase filled with heliconias and red tropical blooms',
      title: 'Costa Rican flora & craft',
      subtitle: 'Carved ceramic and heliconia bouquets gathered on the estate',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-domaine-soir.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne du domaine de Finca Ventanas au crépuscule au cœur de la jungle',
      title: 'Le domaine vu du ciel',
      subtitle: 'Architecture intégrée dans la forêt tropicale de Matapalo',
    },
    en: {
      alt: 'Aerial view of the Finca Ventanas estate at dusk in the heart of the jungle',
      title: 'The estate from above',
      subtitle: 'Architecture woven into the rainforest of Matapalo',
    },
  },
  {
    src: '/images/gallery/vue-generale-domaine-crepuscule.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue panoramique du domaine et de ses installations solaires en contrebas de la villa',
      title: 'Propriété & autonomie solaire',
      subtitle: 'Jardin en restanques et panneaux solaires intégrés au terrain',
    },
    en: {
      alt: 'Panoramic view of the estate and its solar array below the villa',
      title: 'Estate & solar autonomy',
      subtitle: 'Terraced gardens and solar panels integrated into the hillside',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-foret-villa.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne des collines brumeuses de Puntarenas surplombant Finca Ventanas',
      title: 'Dans la canopée de Puntarenas',
      subtitle: 'Brume matinale sur les reliefs boisés entourant la propriété',
    },
    en: {
      alt: 'Aerial view of misty Puntarenas hills overlooking Finca Ventanas',
      title: 'In the Puntarenas canopy',
      subtitle: 'Morning mist over the forested ridges surrounding the property',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-cote-pacifique.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne de la côte Pacifique et de la forêt tropicale à Matapalo',
      title: 'Littoral de Playa Matapalo',
      subtitle: 'Là où la forêt primaire rejoint l’océan Pacifique',
    },
    en: {
      alt: 'Aerial view of the Pacific coastline and rainforest at Matapalo',
      title: 'Playa Matapalo coastline',
      subtitle: 'Where primary rainforest meets the Pacific Ocean',
    },
  },
  {
    src: '/images/gallery/casita-exterieur-jour.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Pavillon invité sur deux niveaux avec escalier extérieur en bois et balcon face à la forêt',
      title: 'La Casita à deux niveaux',
      subtitle: 'Pavillon indépendant avec terrasse et balcon en bois',
    },
    en: {
      alt: 'Two-story guest pavilion with exterior wooden stairs and forest-facing balcony',
      title: 'The two-story Casita',
      subtitle: 'Independent pavilion with wooden terrace and balcony',
    },
  },
  {
    src: '/images/gallery/suite-etage-vue-ocean.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite de l’étage ouverte sur un balcon en bois avec fauteuils à bascule et vue mer',
      title: 'Suite de l’étage — Vue océan',
      subtitle: 'Charpente cathédrale, suspension en rotin et balcon face au Pacifique',
    },
    en: {
      alt: 'Upper suite opening onto a wooden balcony with rocking chairs and ocean view',
      title: 'Upper Suite — Ocean view',
      subtitle: 'Cathedral timber ceiling, rattan pendant, and Pacific balcony',
    },
  },
  {
    src: '/images/gallery/suite-etage-jour.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre de la casita avec lit king-size, canapé terracotta et miroir en teck',
      title: 'Suite de l’étage — Côté salon',
      subtitle: 'Volume sous charpente sombre et touches terracotta',
    },
    en: {
      alt: 'Casita bedroom with king bed, terracotta sofa, and teak mirror',
      title: 'Upper Suite — Lounge side',
      subtitle: 'High dark-timber ceiling and warm terracotta accents',
    },
  },
  {
    src: '/images/gallery/suite-etage-soir-balcon.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite de l’étage à l’heure bleue ouverte sur le balcon avec fauteuil à bascule',
      title: 'Suite de l’étage — Heure bleue',
      subtitle: 'Éclairage tamisé et brise du soir depuis le balcon privé',
    },
    en: {
      alt: 'Upper suite at blue hour opening onto the balcony with rocking chair',
      title: 'Upper Suite — Blue hour',
      subtitle: 'Soft evening light and night breeze from the private balcony',
    },
  },
  {
    src: '/images/gallery/salle-de-bain-teck-pierre.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle de bain en pierre naturelle et meuble vasque suspendu en teck avec douche vitrée',
      title: 'Salle de bain en teck & pierre',
      subtitle: 'Grande douche à l’italienne et menuiserie sur mesure',
    },
    en: {
      alt: 'Natural stone bathroom with floating teak vanity and glass walk-in shower',
      title: 'Teak & stone bathroom',
      subtitle: 'Large walk-in shower and custom woodwork',
    },
  },
  {
    src: '/images/gallery/salle-de-bain-rangements-teck.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Espace dressing et rangements en bois massif avec coin café et fenêtre sur la jungle',
      title: 'Dressing & coin café en teck',
      subtitle: 'Rangements artisanaux et vue directe sur la végétation',
    },
    en: {
      alt: 'Solid wood dressing area and storage with coffee corner and jungle window',
      title: 'Teak dressing & coffee nook',
      subtitle: 'Handcrafted cabinetry with direct views of the foliage',
    },
  },
  {
    src: '/images/gallery/salle-de-bain-douche-canopee.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Douche vitrée en pierre hexagonale ouvrant sur la cime des arbres tropicaux',
      title: 'Douche ouverte sur la canopée',
      subtitle: 'Pierre hexagonale grise et fenêtre panoramique sur la forêt',
    },
    en: {
      alt: 'Hexagonal stone glass shower opening onto tropical treetops',
      title: 'Canopy-view shower',
      subtitle: 'Grey hexagonal stone and panoramic rainforest window',
    },
  },
  {
    src: '/images/gallery/cuisine-ouverte-suspensions.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Cuisine ouverte équipée avec îlot central, piano de cuisson inox et suspensions tressées',
      title: 'La grande cuisine ouverte',
      subtitle: 'Piano de cuisson professionnel, îlot blanc et suspensions artisanales',
    },
    en: {
      alt: 'Equipped open kitchen with central island, stainless range, and woven pendants',
      title: 'The grand open kitchen',
      subtitle: 'Professional range, white island, and artisanal pendant lamps',
    },
  },
  {
    src: '/images/gallery/cuisine-ilot-tabourets.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Détail de l’îlot de cuisine en quartz et bois avec quatre tabourets tressés',
      title: 'Îlot central & tabourets tressés',
      subtitle: 'Ouverture en accordéon sur le jardin et le rancho',
    },
    en: {
      alt: 'Detail of quartz and wood kitchen island with four woven barstools',
      title: 'Center island & woven stools',
      subtitle: 'Bi-fold doors opening onto the garden and rancho',
    },
  },
  {
    src: '/images/gallery/salon-sejour-guitare.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Salon lumineux avec fauteuils en cannage, tables basses en teck et guitare acoustique',
      title: 'Le salon face à la nature',
      subtitle: 'Fauteuils en cannage, bois brut et baies vitrées toute hauteur',
    },
    en: {
      alt: 'Bright living room with cane armchairs, teak coffee tables, and acoustic guitar',
      title: 'Living room facing nature',
      subtitle: 'Cane armchairs, raw timber, and floor-to-ceiling glass doors',
    },
  },
  {
    src: '/images/gallery/salon-fauteuil-cannage.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin lecture du séjour avec fauteuil en rotin, miroir en teck et bouquet tropical',
      title: 'Détails du grand séjour',
      subtitle: 'Miroir en teck, céramique locale et perspective sur le patio',
    },
    en: {
      alt: 'Living area reading corner with rattan chair, teak mirror, and tropical bouquet',
      title: 'Great room details',
      subtitle: 'Teak mirror, local ceramics, and sightline toward the patio',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-facade-jour.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne frontale de Finca Ventanas en plein jour avec piscine, rancho et casita',
      title: 'Architecture vue du ciel',
      subtitle: 'Symétrie de la villa principale, du rancho et de la piscine',
    },
    en: {
      alt: 'Frontal aerial view of Finca Ventanas by day with pool, rancho, and casita',
      title: 'Architecture from above',
      subtitle: 'Symmetry of the main villa, rancho, and swimming pool',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-domaine-jour.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne de trois quarts du domaine de Finca Ventanas entouré par la forêt tropicale',
      title: 'Le domaine en plein soleil',
      subtitle: 'Espaces extérieurs, bassin à débordement et jardins arborés',
    },
    en: {
      alt: 'Three-quarter aerial view of the Finca Ventanas estate surrounded by rainforest',
      title: 'The estate in full sun',
      subtitle: 'Outdoor living areas, infinity pool, and landscaped grounds',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-jungle-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne haute altitude montrant Finca Ventanas entre jungle dense et océan Pacifique',
      title: 'Entre jungle et Pacifique',
      subtitle: 'Situation privilégiée à quelques minutes de Playa Matapalo',
    },
    en: {
      alt: 'High-altitude aerial view showing Finca Ventanas between dense jungle and Pacific Ocean',
      title: 'Between jungle and Pacific',
      subtitle: 'Prime setting just minutes from Playa Matapalo',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-zenith-villa.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aérienne zénithale des toitures, de la palapa d’entrée, de la piscine et des panneaux solaires',
      title: 'Plan zénithal du domaine',
      subtitle: 'Toitures, allée privée et installation solaire autonome',
    },
    en: {
      alt: 'Overhead aerial view of rooftops, entry palapa, pool, and solar array',
      title: 'Overhead estate plan',
      subtitle: 'Rooflines, private driveway, and off-grid solar installation',
    },
  },
  {
    src: '/images/gallery/piscine-horizon-pacifique.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine à débordement turquoise entourée de palmiers face à l’océan Pacifique',
      title: 'Piscine face au Pacifique',
      subtitle: 'Bassin à débordement, transats en bois et horizon marin',
    },
    en: {
      alt: 'Turquoise infinity pool framed by palms overlooking the Pacific Ocean',
      title: 'Pool facing the Pacific',
      subtitle: 'Infinity edge, wooden loungers, and ocean horizon',
    },
  },
  {
    src: '/images/gallery/veranda-fauteuils-teck.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Véranda couverte avec fauteuils Adirondack en teck et baies vitrées ouvertes',
      title: 'La véranda en teck',
      subtitle: 'Fauteuils face à la mer à l’abri du soleil tropical',
    },
    en: {
      alt: 'Covered veranda with teak Adirondack chairs and open glass doors',
      title: 'The teak veranda',
      subtitle: 'Ocean-facing chairs shaded from the tropical sun',
    },
  },
  {
    src: '/images/gallery/salon-perspective-ocean.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Perspective symétrique du grand salon ouvert sur la terrasse et l’océan Pacifique',
      title: 'Ouverture sur l’océan',
      subtitle: 'Colonnes en bois massif, guitare et brise transversale',
    },
    en: {
      alt: 'Symmetrical view of the great room opening onto the terrace and Pacific Ocean',
      title: 'Opening onto the ocean',
      subtitle: 'Solid wood columns, guitar, and cross-breeze',
    },
  },
  {
    src: '/images/gallery/grand-salon-canape-lin.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Grand salon lumineux avec canapé en lin blanc, tables en teck et salle à manger',
      title: 'Le grand salon en lin & teck',
      subtitle: 'Espace de vie traversant baigné de lumière naturelle',
    },
    en: {
      alt: 'Bright great room with white linen sofa, teak tables, and dining area',
      title: 'Great room in linen & teak',
      subtitle: 'Flow-through living space bathed in natural light',
    },
  },
  {
    src: '/images/gallery/piece-de-vie-axe-central.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue depuis l’îlot central vers la salle à manger en bois massif et le salon',
      title: 'L’espace de vie traversant',
      subtitle: 'Cuisine, grande table en teck et salon sous charpente haute',
    },
    en: {
      alt: 'View from the kitchen island toward the solid wood dining table and lounge',
      title: 'Flow-through living space',
      subtitle: 'Kitchen, grand teak dining table, and lounge beneath high beams',
    },
  },
  {
    src: '/images/gallery/salle-a-manger-cuisine-ocean.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle à manger en bois massif et cuisine ouverte sur le rancho et la mer',
      title: 'Table d’hôtes & cuisine ouverte',
      subtitle: 'Baies en accordéon ouvertes sur le rancho et le Pacifique',
    },
    en: {
      alt: 'Solid wood dining room and open kitchen facing the rancho and sea',
      title: 'Dining table & open kitchen',
      subtitle: 'Bi-fold doors open to the rancho and the Pacific',
    },
  },
  {
    src: '/images/gallery/piece-de-vie-charpente.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Vue verticale du salon, de la salle à manger et de la cuisine sous plafond en bois',
      title: 'Volumes & charpente tropicale',
      subtitle: 'Suspensions tressées et circulation fluide entre dedans et dehors',
    },
    en: {
      alt: 'Vertical view of the lounge, dining area, and kitchen beneath a timber ceiling',
      title: 'Volumes & tropical timber',
      subtitle: 'Woven pendants and seamless indoor-outdoor flow',
    },
  },
  {
    src: '/images/gallery/salle-a-manger-detail-teck.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Détail de la table et des chaises en teck massif avec fauteuils en cannage',
      title: 'Menuiserie en teck massif',
      subtitle: 'Lignes épurées et assises en cannage naturel',
    },
    en: {
      alt: 'Detail of solid teak dining table and chairs with natural cane seating',
      title: 'Solid teak joinery',
      subtitle: 'Clean lines and natural cane seating',
    },
  },
  {
    src: '/images/gallery/cuisine-table-ananas.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Table dressée avec ananas frais devant la cuisine et ses trois suspensions tressées',
      title: 'Saveurs tropicales à table',
      subtitle: 'Fruits du marché et cuisine équipée en plein cœur de la villa',
    },
    en: {
      alt: 'Table set with fresh pineapple in front of the kitchen and three woven pendants',
      title: 'Tropical flavors at the table',
      subtitle: 'Market fruit and equipped kitchen at the heart of the villa',
    },
  },
  {
    src: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite ouverte sur la terrasse privée, la piscine et l’océan Pacifique',
      title: 'Réveil face au Pacifique',
      subtitle: 'Baies vitrées panoramiques ouvrant sur la terrasse et la mer',
    },
    en: {
      alt: 'Suite opening onto the private terrace, pool, and Pacific Ocean',
      title: 'Waking up to the Pacific',
      subtitle: 'Panoramic glass doors opening onto the terrace and sea',
    },
  },
  {
    src: '/images/gallery/chambre-vue-mer-douche-exterieure.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre vue mer avec literie blanche, coussins bleus et accès à la douche minérale',
      title: 'Suite Océan & salle d’eau',
      subtitle: 'Ouverture sur le jardin tropical et la douche en pierre',
    },
    en: {
      alt: 'Ocean-view bedroom with white linens, blue cushions, and access to stone shower',
      title: 'Ocean Suite & bath',
      subtitle: 'Opening onto the tropical garden and stone shower',
    },
  },
  {
    src: '/images/gallery/chambre-vue-mer-symetrie.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre avec tête de lit en teck, paniers tressés muraux et suspensions en osier',
      title: 'Suite Océan — Symétrie & lin',
      subtitle: 'Artisanat tressé, teck chaleureux et lumière douce',
    },
    en: {
      alt: 'Bedroom with teak headboard, woven wall baskets, and wicker pendants',
      title: 'Ocean Suite — Symmetry & linen',
      subtitle: 'Woven crafts, warm teak, and soft natural light',
    },
  },
  {
    src: '/images/gallery/chambre-bibliotheque-perspective.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin bibliothèque en teck avec fauteuil en cannage ouvrant sur la pièce de vie',
      title: 'Coin lecture & bibliothèque',
      subtitle: 'Étagères en bois massif et perspective sur la cuisine',
    },
    en: {
      alt: 'Teak library nook with cane armchair looking toward the living area',
      title: 'Reading nook & library',
      subtitle: 'Solid wood shelving and sightline into the kitchen',
    },
  },
  {
    src: '/images/gallery/salle-de-bain-double-vasque-vue.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Double vasque face à une large baie vitrée donnant sur les palmiers et l’océan',
      title: 'Double vasque vue mer',
      subtitle: 'Lumière naturelle et vue sur la cime des palmiers',
    },
    en: {
      alt: 'Double vanity facing a wide window overlooking palms and the ocean',
      title: 'Ocean-view double vanity',
      subtitle: 'Natural daylight and views over the palm tops',
    },
  },
  {
    src: '/images/gallery/salle-de-bain-douche-exterieure-pierre.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle de bain ouvrant sur une douche extérieure en pierre sombre à ciel ouvert',
      title: 'Douche minérale à ciel ouvert',
      subtitle: 'Mur de pierre sombre, banc en teck et végétation tropicale',
    },
    en: {
      alt: 'Bathroom opening onto an open-air dark stone outdoor shower',
      title: 'Open-air stone shower',
      subtitle: 'Dark stone wall, teak bench, and tropical greenery',
    },
  },
  {
    src: '/images/gallery/piscine-terrasse-foret.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine turquoise vue depuis l’escalier de la terrasse avec transats, rancho et forêt tropicale',
      title: 'Terrasse, piscine & lisière de forêt',
      subtitle: 'Descente vers le bassin à débordement bordé par la canopée',
    },
    en: {
      alt: 'Turquoise pool seen from the terrace steps with loungers, rancho, and rainforest',
      title: 'Terrace, pool & forest edge',
      subtitle: 'Steps leading down to the infinity pool bordered by the canopy',
    },
  },
];

export function getVillaStats(locale: Locale): VillaStat[] {
  return VILLA_STATS_BY_LOCALE[locale];
}

export function getRooms(locale: Locale): RoomItem[] {
  return ROOMS_BY_LOCALE[locale];
}

export function getCommonSpaces(locale: Locale): CommonSpace[] {
  return COMMON_SPACES_BY_LOCALE[locale];
}

export function getWellnessPillars(locale: Locale): WellnessPillar[] {
  return WELLNESS_PILLARS_BY_LOCALE[locale];
}

export function getCulinaryMoments(locale: Locale): CulinaryMoment[] {
  return CULINARY_MOMENTS_BY_LOCALE[locale];
}

export function getSeasonalRates(locale: Locale): SeasonalRate[] {
  return SEASONAL_RATES_BY_LOCALE[locale];
}

export function getGalleryCategories(
  locale: Locale
): { id: 'all' | GalleryCategory; label: string }[] {
  return GALLERY_CATEGORIES_BY_LOCALE[locale];
}

export function getGalleryPhotos(locale: Locale): GalleryPhoto[] {
  return BILINGUAL_GALLERY_PHOTOS.map((photo) => ({
    src: photo.src,
    category: photo.category,
    orientation: photo.orientation,
    alt: photo[locale].alt,
    title: photo[locale].title,
    subtitle: photo[locale].subtitle,
  }));
}
