import type { Locale } from './translations';

export interface RoomItem {
  id: 'master-suite' | 'casita-etage' | 'casita-jardin';
  buildingLabel: string;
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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const VILLA_STATS_BY_LOCALE: Record<Locale, VillaStat[]> = {
  fr: [
    { label: 'Chambres indépendantes', value: '03', detail: '1 master villa · 2 suites casita' },
    { label: 'Altitude', value: '335 m', detail: '1 100 pieds · Brise océanique constante' },
    { label: 'Plages de surf', value: '10 min', detail: 'En voiture depuis la villa' },
    { label: 'Parc national Corcovado', value: '30 min', detail: 'Péninsule d’Osa · Biodiversité unique' },
  ],
  en: [
    { label: 'Independent bedrooms', value: '03', detail: '1 main villa · 2 casita suites' },
    { label: 'Elevation', value: '1,100 ft', detail: '335 m · Constant ocean breeze' },
    { label: 'Surf beaches', value: '10 min', detail: 'By car from the villa' },
    { label: 'Corcovado National Park', value: '30 min', detail: 'Osa Peninsula · Unique biodiversity' },
  ],
};

const ROOMS_BY_LOCALE: Record<Locale, RoomItem[]> = {
  fr: [
    {
      id: 'master-suite',
      buildingLabel: 'Villa principale',
      indexLabel: 'Master Bedroom',
      levelLabel: 'Villa principale · Accès direct pièce de vie & piscine',
      name: 'Master Suite',
      viewLabel: 'Océan & Piscine',
      shortDescription:
        'Située dans la maison principale, elle s’ouvre directement sur l’espace à vivre (salon, salle à manger et cuisine) ainsi que sur la terrasse et la piscine face à l’océan.',
      longDescription:
        'Véritable cœur de Finca Ventanas, la Master Suite occupe une aile privilégiée de la maison principale. Elle communique directement avec le grand espace à vivre (salon, salle à manger et cuisine ouverte) et déploie de larges baies vitrées vers la terrasse, la piscine et le Pacifique. Elle dispose d’une grande salle de bain avec douche à l’italienne, d’un frigidaire privé et d’un coin café/thé.',
      capacity: '2 voyageurs',
      surface: '42 m²',
      bedding: 'Lit King-size en teck',
      highlight: 'Pièce de vie · Piscine · Grande douche',
      specs: [
        'Accès direct salon, salle à manger & cuisine',
        'Terrasse privée face à la piscine & l’océan',
        'Grande salle de bain & douche à l’italienne',
        'Frigidaire privé & coin café/thé',
      ],
      image: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
      imageAlt: 'Master Suite de la villa principale ouverte sur la terrasse, la piscine et l’océan Pacifique',
    },
    {
      id: 'casita-etage',
      buildingLabel: 'Casita · Étage',
      indexLabel: 'Suite privée · Étage',
      levelLabel: 'Casita (niveau supérieur) · Balcon privé vue océan',
      name: 'Suite Privée · Étage',
      viewLabel: 'Balcon & Océan',
      shortDescription:
        'À l’étage de la casita juste à côté de la maison, cette suite indépendante offre un balcon privé face à la canopée et à l’océan, avec tout le confort pour vivre à son rythme.',
      longDescription:
        'Accessible par un escalier extérieur en bois, la suite de l’étage couronne la casita située à quelques pas de la villa principale. Pensée pour offrir une intimité absolue, elle s’ouvre sur un balcon privé avec fauteuils à bascule face à la canopée et au Pacifique, et comprend une grande salle de bain avec douche à l’italienne, un frigidaire privé et un espace café/thé.',
      capacity: '2 voyageurs',
      surface: '36 m²',
      bedding: 'Lit King-size en teck',
      highlight: 'Balcon privé · Entrée indépendante · Café/Thé',
      specs: [
        'Étage de la casita, entrée indépendante',
        'Balcon privé face à la canopée & l’océan',
        'Grande salle de bain & douche à l’italienne',
        'Frigidaire privé & coin café/thé',
      ],
      image: '/images/gallery/suite-etage-vue-ocean.jpg',
      imageAlt: 'Suite privée à l’étage de la casita avec lit king-size en teck et balcon vue océan',
    },
    {
      id: 'casita-jardin',
      buildingLabel: 'Casita · Rez-de-jardin',
      indexLabel: 'Suite privée · Rez-de-jardin',
      levelLabel: 'Casita (niveau inférieur) · Jardin & forêt tropicale',
      name: 'Suite Privée · Jardin',
      viewLabel: 'Jardin & Forêt',
      shortDescription:
        'Au rez-de-jardin de la casita, juste sous la suite de l’étage, cette chambre traversante s’ouvre des deux côtés sur le jardin tropical et les abords de la piscine.',
      longDescription:
        'Installée au niveau inférieur de la casita attenante à la maison, cette suite de plain-pied baigne dans la lumière et la végétation grâce à ses doubles baies vitrées. Elle garantit une parfaite indépendance avec sa grande salle de bain, sa douche à l’italienne, son frigidaire privé et son coin café/thé, à deux pas du jardin et de la piscine.',
      capacity: '2 voyageurs',
      surface: '34 m²',
      bedding: 'Lit Queen-size en cèdre',
      highlight: 'Plain-pied · Double vue jardin · Café/Thé',
      specs: [
        'Rez-de-jardin de la casita, accès de plain-pied',
        'Double ouverture sur le jardin & la forêt tropicale',
        'Grande salle de bain & douche à l’italienne',
        'Frigidaire privé & coin café/thé',
      ],
      image: '/images/gallery/chambre-principale-jour.jpg',
      imageAlt: 'Suite privée en rez-de-jardin de la casita ouverte des deux côtés sur la végétation tropicale',
    },
  ],
  en: [
    {
      id: 'master-suite',
      buildingLabel: 'Main Villa',
      indexLabel: 'Master Bedroom',
      levelLabel: 'Main Villa · Direct access to living area & pool',
      name: 'Master Suite',
      viewLabel: 'Ocean & Pool',
      shortDescription:
        'Set inside the main house, the master bedroom opens directly onto the living room, dining area, and kitchen, as well as the ocean-facing terrace and pool deck.',
      longDescription:
        'The centerpiece of Finca Ventanas, the Master Suite occupies a privileged wing of the main villa. It flows directly into the open-plan living space (lounge, dining room, and kitchen) while floor-to-ceiling glass doors open onto the terrace, pool, and Pacific horizon. It includes a spacious bathroom with a walk-in shower, a private fridge, and a coffee & tea station.',
      capacity: '2 guests',
      surface: '450 sq ft',
      bedding: 'Teak King-size bed',
      highlight: 'Living area · Pool deck · Walk-in shower',
      specs: [
        'Direct access to living room, dining & kitchen',
        'Private terrace facing the pool & ocean',
        'Spacious bathroom & walk-in shower',
        'Private fridge & coffee/tea station',
      ],
      image: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
      imageAlt: 'Master Suite in the main villa opening onto the terrace, pool, and Pacific Ocean',
    },
    {
      id: 'casita-etage',
      buildingLabel: 'Casita · Upper Floor',
      indexLabel: 'Private Suite · Upper Level',
      levelLabel: 'Adjacent Casita (upper floor) · Private ocean-view balcony',
      name: 'Upper Private Suite',
      viewLabel: 'Balcony & Ocean',
      shortDescription:
        'Perched on the upper floor of the two-story casita just steps from the main house, this independent suite features a private wooden balcony overlooking the canopy and Pacific.',
      longDescription:
        'Reached by an exterior wooden staircase, the upper suite crowns the intimate two-story casita right beside the main villa. Designed for complete privacy, it opens onto a private balcony with rocking chairs facing the treetops and ocean, complete with a spacious walk-in shower bathroom, private fridge, and coffee & tea station.',
      capacity: '2 guests',
      surface: '390 sq ft',
      bedding: 'Teak King-size bed',
      highlight: 'Private balcony · Independent entry · Coffee/Tea',
      specs: [
        'Upper level of the casita, private entrance',
        'Private balcony overlooking canopy & ocean',
        'Spacious bathroom & walk-in shower',
        'Private fridge & coffee/tea station',
      ],
      image: '/images/gallery/suite-etage-vue-ocean.jpg',
      imageAlt: 'Upper-floor private suite in the casita with teak king-size bed and ocean-view balcony',
    },
    {
      id: 'casita-jardin',
      buildingLabel: 'Casita · Ground Floor',
      indexLabel: 'Private Suite · Lower Level',
      levelLabel: 'Adjacent Casita (ground floor) · Garden & rainforest',
      name: 'Garden Private Suite',
      viewLabel: 'Garden & Rainforest',
      shortDescription:
        'Located on the ground floor of the casita directly beneath the upper suite, this sunlit dual-aspect bedroom opens on both sides onto the tropical garden and pool path.',
      longDescription:
        'Set on the lower level of the two-story casita right next to the main house, this step-free private suite is framed by glass doors on two sides for effortless cross-breeze and lush garden views. It offers full independence with a spacious walk-in shower bathroom, private fridge, and coffee & tea station.',
      capacity: '2 guests',
      surface: '365 sq ft',
      bedding: 'Cedar Queen-size bed',
      highlight: 'Step-free · Dual garden views · Coffee/Tea',
      specs: [
        'Ground level of the casita, step-free access',
        'Dual-aspect glass doors to garden & rainforest',
        'Spacious bathroom & walk-in shower',
        'Private fridge & coffee/tea station',
      ],
      image: '/images/gallery/chambre-principale-jour.jpg',
      imageAlt: 'Ground-floor private suite in the casita open on both sides to the tropical garden',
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
        'Piscine face à l’océan traitée écologiquement au peroxyde d’hydrogène, sans chlore, pour le respect du corps et de la nature. Transats en teck et poste d’observation sur les toucans, singes, pizotes et perroquets.',
      image: '/images/gallery/piscine-horizon-pacifique.jpg',
      imageAlt: 'Piscine à débordement et terrasse en teck face à l’océan Pacifique',
    },
  ],
  en: [
    {
      id: 'grand-salon',
      number: '01',
      title: 'Breezy Great Room',
      dimensions: '915 sq ft · Constant breeze',
      description:
        'Open living room crossed by a steady gentle breeze so you never feel hot, with an equipped kitchen and canopy views.',
      image: '/images/gallery/grand-salon-canape-lin.jpg',
      imageAlt: 'Open-plan living room in linen and teak with dining area and garden view',
    },
    {
      id: 'piscine-debordement',
      number: '02',
      title: 'Infinity Pool & Ocean View',
      dimensions: '46 × 13 ft · Facing the Pacific',
      description:
        'Ocean-view infinity pool ecologically treated with hydrogen peroxide (chlorine-free to respect both body and nature) with teak loungers and a front-row perch for spotting toucans, monkeys, coatis, and parrots.',
      image: '/images/gallery/piscine-horizon-pacifique.jpg',
      imageAlt: 'Infinity pool and teak terrace overlooking the Pacific Ocean',
    },
  ],
};

const WELLNESS_PILLARS_BY_LOCALE: Record<Locale, WellnessPillar[]> = {
  fr: [
    {
      id: 'souffle',
      step: '01 · Brise océanique & climat idéal',
      title: 'Brise océanique & climat idéal',
      description:
        'Perchée à 335 m d’altitude, la maison profite d’une douce brise océanique constante qui la garde fraîche et agréable tout au long de la journée.',
    },
    {
      id: 'faune',
      step: '02 · Sentiers & faune sauvage',
      title: 'Sentiers & faune sauvage',
      description:
        'Les sentiers partent de votre porte : singes hurleurs, capucins, atèles et saïmiris, toucans et perroquets vivent autour de la maison. Baleines à bosse d’août à octobre.',
    },
    {
      id: 'autonomie',
      step: '03 · Solaire, eau pure & jardin',
      title: 'Solaire, eau pure & jardin',
      description:
        'La villa est alimentée par ses panneaux solaires et son puits d’eau pure, et la piscine est traitée de façon écologique au peroxyde d’hydrogène, sans chlore, pour respecter le corps et la nature. Le jardin offre fruits, légumes et herbes selon la saison, ainsi qu’un poulailler de poules élevées en plein air et nourries avec une alimentation de grande qualité.',
    },
  ],
  en: [
    {
      id: 'souffle',
      step: '01 · Ocean breeze & ideal climate',
      title: 'Ocean breeze & ideal climate',
      description:
        'Perched at 1,100 feet, the house enjoys a gentle, constant ocean breeze that keeps it cool and comfortable all day long.',
    },
    {
      id: 'faune',
      step: '02 · Trails & wildlife',
      title: 'Trails & wildlife',
      description:
        'Trails start at your door: howler, capuchin, spider, and squirrel monkeys, toucans, and parrots live all around the house. Humpback whales from August to October.',
    },
    {
      id: 'autonomie',
      step: '03 · Solar, pure water & garden',
      title: 'Solar, pure water & garden',
      description:
        'The villa runs on its own solar panels and pure deep-well water, and the pool is ecologically treated with hydrogen peroxide, completely chlorine-free, to respect both the body and nature. The garden grows seasonal fruits, vegetables, and herbs alongside a coop of free-range hens fed top-quality feed.',
    },
  ],
};

const CULINARY_MOMENTS_BY_LOCALE: Record<Locale, CulinaryMoment[]> = {
  fr: [
    {
      time: 'Matin · Réveil en forêt',
      title: 'Café & œufs frais du matin',
      detail:
        'Coin café/thé dans chaque suite et œufs frais tous les matins au poulailler (poules élevées en plein air, nourriture de grande qualité), avec fruits, légumes et herbes du jardin selon la saison.',
    },
    {
      time: 'Journée · À 10 min en voiture',
      title: 'Plages de surf de Cabo Matapalo',
      detail: 'Vagues et plages sauvages, puis retour à la fraîcheur de la piscine. Corcovado à 30 min pour les explorateurs.',
    },
    {
      time: 'Soirée · Lodges voisins',
      title: 'Dîner à deux pas',
      detail: 'Plusieurs lodges à courte distance servent le dîner sur réservation, sans reprendre la route de Puerto Jiménez.',
    },
  ],
  en: [
    {
      time: 'Morning · Waking up in the forest',
      title: 'Coffee & fresh morning eggs',
      detail:
        'Coffee/tea corner in each suite and fresh eggs every morning from the coop (free-range hens fed top-quality feed), alongside seasonal fruits, vegetables, and herbs from the garden.',
    },
    {
      time: 'Daytime · 10 min by car',
      title: 'Cabo Matapalo’s surf beaches',
      detail: 'Waves and wild beaches, then back to the cool pool. Corcovado is 30 minutes away for explorers.',
    },
    {
      time: 'Evening · Nearby lodges',
      title: 'Dinner close by',
      detail: 'Several lodges a short distance away serve dinner by reservation, with no need to drive back to Puerto Jiménez.',
    },
  ],
};

const SEASONAL_RATES_BY_LOCALE: Record<Locale, SeasonalRate[]> = {
  fr: [
    {
      season: 'Haute Saison',
      period: 'Décembre à avril',
      ratePerNight: 890,
      minStay: '3 nuits minimum',
      note: 'Saison sèche, couchers de soleil dorés sur le Pacifique.',
    },
    {
      season: 'Saison Verte',
      period: 'Mai à novembre',
      ratePerNight: 690,
      minStay: '3 nuits minimum',
      note: 'Forêt luxuriante, calme absolu et baleines à bosse d’août à octobre.',
    },
  ],
  en: [
    {
      season: 'High Season',
      period: 'December to April',
      ratePerNight: 890,
      minStay: '3 nights minimum',
      note: 'Dry season, golden sunsets over the Pacific.',
    },
    {
      season: 'Green Season',
      period: 'May to November',
      ratePerNight: 690,
      minStay: '3 nights minimum',
      note: 'Lush rainforest, utter serenity, and humpback whales from August to October.',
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
      subtitle: 'Villa principale, casita privée, rancho et bassin à débordement',
    },
    en: {
      alt: 'Full daytime view of Finca Ventanas, rancho, casita, and pool',
      title: 'Daytime overview',
      subtitle: 'Main villa, private casita, rancho, and infinity pool',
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
    src: '/images/gallery/casita-exterieur-jour.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Casita privée sur deux niveaux avec escalier extérieur en bois et balcon face à la forêt',
      title: 'La Casita à deux niveaux',
      subtitle: 'Pavillon indépendant avec terrasse et balcon en bois',
    },
    en: {
      alt: 'Two-story private casita with exterior wooden stairs and forest-facing balcony',
      title: 'The two-story Casita',
      subtitle: 'Independent pavilion with wooden terrace and balcony',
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
      title: 'Suite Océan · Symétrie & lin',
      subtitle: 'Artisanat tressé, teck chaleureux et lumière douce',
    },
    en: {
      alt: 'Bedroom with teak headboard, woven wall baskets, and wicker pendants',
      title: 'Ocean Suite · Symmetry & linen',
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
    src: '/images/gallery/chambre-principale-bibliotheque-et-plafond-cathedrale.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre principale bibliotheque et plafond cathedrale à Finca Ventanas, Cabo Matapalo',
      title: 'Chambre principale bibliotheque et plafond cathedrale',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Chambre principale bibliotheque et plafond cathedrale at Finca Ventanas, Cabo Matapalo',
      title: 'Chambre principale bibliotheque et plafond cathedrale',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/salle-de-bain-double-vasque-bois-et-douche-exterieure.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Salle de bain double vasque bois et douche exterieure à Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain double vasque bois et douche exterieure',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salle de bain double vasque bois et douche exterieure at Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain double vasque bois et douche exterieure',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/acces-douche-exterieure-en-pierre-noire-depuis-salle-de-bain.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Acces douche exterieure en pierre noire depuis salle de bain à Finca Ventanas, Cabo Matapalo',
      title: 'Acces douche exterieure en pierre noire depuis salle de bain',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Acces douche exterieure en pierre noire depuis salle de bain at Finca Ventanas, Cabo Matapalo',
      title: 'Acces douche exterieure en pierre noire depuis salle de bain',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/douche-exterieure-en-pierre-noire-et-galets.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Douche exterieure en pierre noire et galets à Finca Ventanas, Cabo Matapalo',
      title: 'Douche exterieure en pierre noire et galets',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Douche exterieure en pierre noire et galets at Finca Ventanas, Cabo Matapalo',
      title: 'Douche exterieure en pierre noire et galets',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/douche-exterieure-et-baignoire-balneo-cour-en-pierre.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Douche exterieure et baignoire balneo cour en pierre à Finca Ventanas, Cabo Matapalo',
      title: 'Douche exterieure et baignoire balneo cour en pierre',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Douche exterieure et baignoire balneo cour en pierre at Finca Ventanas, Cabo Matapalo',
      title: 'Douche exterieure et baignoire balneo cour en pierre',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/baignoire-balneo-face-a-la-baie-vitree-et-ocean.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Baignoire balneo face a la baie vitree et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Baignoire balneo face a la baie vitree et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Baignoire balneo face a la baie vitree et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Baignoire balneo face a la baie vitree et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/baignoire-balneo-exterieure-vue-ocean-et-banc-bois.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Baignoire balneo exterieure vue ocean et banc bois à Finca Ventanas, Cabo Matapalo',
      title: 'Baignoire balneo exterieure vue ocean et banc bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Baignoire balneo exterieure vue ocean et banc bois at Finca Ventanas, Cabo Matapalo',
      title: 'Baignoire balneo exterieure vue ocean et banc bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/pommeau-douche-pluie-sur-mur-en-pierre-noire.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Pommeau douche pluie sur mur en pierre noire à Finca Ventanas, Cabo Matapalo',
      title: 'Pommeau douche pluie sur mur en pierre noire',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Pommeau douche pluie sur mur en pierre noire at Finca Ventanas, Cabo Matapalo',
      title: 'Pommeau douche pluie sur mur en pierre noire',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/detail-mur-en-pierre-de-lave-noire-texturee.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail mur en pierre de lave noire texturee à Finca Ventanas, Cabo Matapalo',
      title: 'Detail mur en pierre de lave noire texturee',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail mur en pierre de lave noire texturee at Finca Ventanas, Cabo Matapalo',
      title: 'Detail mur en pierre de lave noire texturee',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/suite-etage-vue-ocean.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite de l’étage ouverte sur un balcon en bois avec fauteuils à bascule et vue mer',
      title: 'Suite de l’étage · Vue océan',
      subtitle: 'Charpente cathédrale, suspension en rotin et balcon face au Pacifique',
    },
    en: {
      alt: 'Upper suite opening onto a wooden balcony with rocking chairs and ocean view',
      title: 'Upper Suite · Ocean view',
      subtitle: 'Cathedral timber ceiling, rattan pendant, and Pacific balcony',
    },
  },
  {
    src: '/images/gallery/suite-etage-jour.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre de la casita avec lit king-size, canapé terracotta et miroir en teck',
      title: 'Suite de l’étage · Côté salon',
      subtitle: 'Volume sous charpente sombre et touches terracotta',
    },
    en: {
      alt: 'Casita bedroom with king bed, terracotta sofa, and teak mirror',
      title: 'Upper Suite · Lounge side',
      subtitle: 'High dark-timber ceiling and warm terracotta accents',
    },
  },
  {
    src: '/images/gallery/suite-etage-lit-king-decoration-rotin-et-fenetre-palmiers.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite etage lit king decoration rotin et fenetre palmiers à Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage lit king decoration rotin et fenetre palmiers',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Suite etage lit king decoration rotin et fenetre palmiers at Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage lit king decoration rotin et fenetre palmiers',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/suite-etage-plafond-bois-suspensions-paille-et-canape.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Suite etage plafond bois suspensions paille et canape à Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage plafond bois suspensions paille et canape',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Suite etage plafond bois suspensions paille et canape at Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage plafond bois suspensions paille et canape',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/suite-etage-canape-rouge-tv-et-acces-balcon.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite etage canape rouge tv et acces balcon à Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage canape rouge tv et acces balcon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Suite etage canape rouge tv et acces balcon at Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage canape rouge tv et acces balcon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/suite-etage-soir-balcon.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite de l’étage à l’heure bleue ouverte sur le balcon avec fauteuil à bascule',
      title: 'Suite de l’étage · Heure bleue',
      subtitle: 'Éclairage tamisé et brise du soir depuis le balcon privé',
    },
    en: {
      alt: 'Upper suite at blue hour opening onto the balcony with rocking chair',
      title: 'Upper Suite · Blue hour',
      subtitle: 'Soft evening light and night breeze from the private balcony',
    },
  },
  {
    src: '/images/gallery/suite-etage-lit-king-et-balcon-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite etage lit king et balcon de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage lit king et balcon de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Suite etage lit king et balcon de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Suite etage lit king et balcon de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/detail-tete-de-lit-tressage-rotin-et-lampe-suite-etage.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail tete de lit tressage rotin et lampe suite etage à Finca Ventanas, Cabo Matapalo',
      title: 'Detail tete de lit tressage rotin et lampe suite etage',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail tete de lit tressage rotin et lampe suite etage at Finca Ventanas, Cabo Matapalo',
      title: 'Detail tete de lit tressage rotin et lampe suite etage',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/coin-fauteuil-tresse-et-chevet-bois-suite-etage.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin fauteuil tresse et chevet bois suite etage à Finca Ventanas, Cabo Matapalo',
      title: 'Coin fauteuil tresse et chevet bois suite etage',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Coin fauteuil tresse et chevet bois suite etage at Finca Ventanas, Cabo Matapalo',
      title: 'Coin fauteuil tresse et chevet bois suite etage',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/salle-de-bain-suite-etage-vasque-bois-et-douche-vagues.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle de bain suite etage vasque bois et douche vagues à Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain suite etage vasque bois et douche vagues',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salle de bain suite etage vasque bois et douche vagues at Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain suite etage vasque bois et douche vagues',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/detail-vasque-bois-miroir-et-luminaires-suite-etage.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail vasque bois miroir et luminaires suite etage à Finca Ventanas, Cabo Matapalo',
      title: 'Detail vasque bois miroir et luminaires suite etage',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail vasque bois miroir et luminaires suite etage at Finca Ventanas, Cabo Matapalo',
      title: 'Detail vasque bois miroir et luminaires suite etage',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/douche-carrelage-vagues-noires-et-banc-bois.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Douche carrelage vagues noires et banc bois à Finca Ventanas, Cabo Matapalo',
      title: 'Douche carrelage vagues noires et banc bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Douche carrelage vagues noires et banc bois at Finca Ventanas, Cabo Matapalo',
      title: 'Douche carrelage vagues noires et banc bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/douche-a-litalienne-avec-fenetre-sur-les-palmiers.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Douche a litalienne avec fenetre sur les palmiers à Finca Ventanas, Cabo Matapalo',
      title: 'Douche a litalienne avec fenetre sur les palmiers',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Douche a litalienne avec fenetre sur les palmiers at Finca Ventanas, Cabo Matapalo',
      title: 'Douche a litalienne avec fenetre sur les palmiers',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/pommeau-douche-pluie-carrelage-gris-suite-etage.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Pommeau douche pluie carrelage gris suite etage à Finca Ventanas, Cabo Matapalo',
      title: 'Pommeau douche pluie carrelage gris suite etage',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Pommeau douche pluie carrelage gris suite etage at Finca Ventanas, Cabo Matapalo',
      title: 'Pommeau douche pluie carrelage gris suite etage',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/balcon-couvert-etage-fauteuils-a-bascule-vue-ocean.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Balcon couvert etage fauteuils a bascule vue ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Balcon couvert etage fauteuils a bascule vue ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Balcon couvert etage fauteuils a bascule vue ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Balcon couvert etage fauteuils a bascule vue ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/balcon-en-bois-fauteuils-a-bascule-et-baie-vitree.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Balcon en bois fauteuils a bascule et baie vitree à Finca Ventanas, Cabo Matapalo',
      title: 'Balcon en bois fauteuils a bascule et baie vitree',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Balcon en bois fauteuils a bascule et baie vitree at Finca Ventanas, Cabo Matapalo',
      title: 'Balcon en bois fauteuils a bascule et baie vitree',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/mange-debout-bois-et-fauteuil-a-bascule-sur-balcon.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Mange debout bois et fauteuil a bascule sur balcon à Finca Ventanas, Cabo Matapalo',
      title: 'Mange debout bois et fauteuil a bascule sur balcon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Mange debout bois et fauteuil a bascule sur balcon at Finca Ventanas, Cabo Matapalo',
      title: 'Mange debout bois et fauteuil a bascule sur balcon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-balcon-etage-piscine-toit-de-chaume-et-ocean.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue balcon etage piscine toit de chaume et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue balcon etage piscine toit de chaume et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue balcon etage piscine toit de chaume et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue balcon etage piscine toit de chaume et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-plongeante-piscine-transats-et-jardin-depuis-balcon.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Vue plongeante piscine transats et jardin depuis balcon à Finca Ventanas, Cabo Matapalo',
      title: 'Vue plongeante piscine transats et jardin depuis balcon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue plongeante piscine transats et jardin depuis balcon at Finca Ventanas, Cabo Matapalo',
      title: 'Vue plongeante piscine transats et jardin depuis balcon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/chambre-principale-jour.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite privée en rez-de-jardin de la casita ouverte des deux côtés sur le jardin et la piscine',
      title: 'Suite Privée Jardin · Lumière du jour',
      subtitle: 'Baies vitrées traversantes, tête de lit en teck et suspensions naturelles',
    },
    en: {
      alt: 'Ground-floor casita private suite open on both sides to the garden and pool',
      title: 'Garden Private Suite · Daylight',
      subtitle: 'Dual-aspect glass doors, teak headboard, and natural pendants',
    },
  },
  {
    src: '/images/gallery/chambre-principale-soir.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Suite privée en rez-de-jardin le soir avec éclairage chaleureux et banquette en rotin',
      title: 'Suite Privée Jardin · Ambiance du soir',
      subtitle: 'Lumières chaudes, plafond en bois sombre et vue sur la végétation nocturne',
    },
    en: {
      alt: 'Ground-floor private suite at night with warm lighting and rattan bench',
      title: 'Garden Private Suite · Evening glow',
      subtitle: 'Warm lighting, dark wood ceiling, and night garden view',
    },
  },
  {
    src: '/images/gallery/chambre-invites-rez-de-jardin-lit-rose-et-tableau.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre invites rez de jardin lit rose et tableau à Finca Ventanas, Cabo Matapalo',
      title: 'Chambre invites rez de jardin lit rose et tableau',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Chambre invites rez de jardin lit rose et tableau at Finca Ventanas, Cabo Matapalo',
      title: 'Chambre invites rez de jardin lit rose et tableau',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/chambre-invites-rez-de-jardin-banquette-et-vue-jungle.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Chambre invites rez de jardin banquette et vue jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Chambre invites rez de jardin banquette et vue jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Chambre invites rez de jardin banquette et vue jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Chambre invites rez de jardin banquette et vue jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/detail-chevet-lampe-rotin-et-tableau-chambre-invites.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail chevet lampe rotin et tableau chambre invites à Finca Ventanas, Cabo Matapalo',
      title: 'Detail chevet lampe rotin et tableau chambre invites',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail chevet lampe rotin et tableau chambre invites at Finca Ventanas, Cabo Matapalo',
      title: 'Detail chevet lampe rotin et tableau chambre invites',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
    src: '/images/gallery/salle-de-bain-chambre-invites-vasque-bois-et-coin-cafe.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle de bain chambre invites vasque bois et coin cafe à Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain chambre invites vasque bois et coin cafe',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salle de bain chambre invites vasque bois et coin cafe at Finca Ventanas, Cabo Matapalo',
      title: 'Salle de bain chambre invites vasque bois et coin cafe',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/douche-en-pierre-noire-banc-bois-et-carrelage-hexagonal.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Douche en pierre noire banc bois et carrelage hexagonal à Finca Ventanas, Cabo Matapalo',
      title: 'Douche en pierre noire banc bois et carrelage hexagonal',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Douche en pierre noire banc bois et carrelage hexagonal at Finca Ventanas, Cabo Matapalo',
      title: 'Douche en pierre noire banc bois et carrelage hexagonal',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/entree-suite-jardin-fauteuils-a-bascule-et-balcon.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Entree suite jardin fauteuils a bascule et balcon à Finca Ventanas, Cabo Matapalo',
      title: 'Entree suite jardin fauteuils a bascule et balcon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Entree suite jardin fauteuils a bascule et balcon at Finca Ventanas, Cabo Matapalo',
      title: 'Entree suite jardin fauteuils a bascule et balcon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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
      alt: 'Vue aérienne des collines brumeuses de la péninsule d’Osa surplombant Finca Ventanas',
      title: 'Dans la canopée de la péninsule d’Osa',
      subtitle: 'Brume matinale sur les reliefs boisés entourant la propriété',
    },
    en: {
      alt: 'Aerial view of misty Osa Peninsula hills overlooking Finca Ventanas',
      title: 'In the Osa Peninsula canopy',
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
  {
    src: '/images/gallery/abri-voiture-toit-de-chaume-entoure-de-palmiers.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Abri voiture toit de chaume entoure de palmiers à Finca Ventanas, Cabo Matapalo',
      title: 'Abri voiture toit de chaume entoure de palmiers',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Abri voiture toit de chaume entoure de palmiers at Finca Ventanas, Cabo Matapalo',
      title: 'Abri voiture toit de chaume entoure de palmiers',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/allee-pavee-menant-au-poulailler-et-plantes-tropicales.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Allee pavee menant au poulailler et plantes tropicales à Finca Ventanas, Cabo Matapalo',
      title: 'Allee pavee menant au poulailler et plantes tropicales',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Allee pavee menant au poulailler et plantes tropicales at Finca Ventanas, Cabo Matapalo',
      title: 'Allee pavee menant au poulailler et plantes tropicales',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/ananas-et-noix-de-coco-sur-table-en-bois-salon.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Ananas et noix de coco sur table en bois salon à Finca Ventanas, Cabo Matapalo',
      title: 'Ananas et noix de coco sur table en bois salon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Ananas et noix de coco sur table en bois salon at Finca Ventanas, Cabo Matapalo',
      title: 'Ananas et noix de coco sur table en bois salon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/barbecue-inox-encastre-sous-toit-de-chaume.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Barbecue inox encastre sous toit de chaume à Finca Ventanas, Cabo Matapalo',
      title: 'Barbecue inox encastre sous toit de chaume',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Barbecue inox encastre sous toit de chaume at Finca Ventanas, Cabo Matapalo',
      title: 'Barbecue inox encastre sous toit de chaume',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/bouquet-fleurs-tropicales-au-premier-plan-salon.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Bouquet fleurs tropicales au premier plan salon à Finca Ventanas, Cabo Matapalo',
      title: 'Bouquet fleurs tropicales au premier plan salon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Bouquet fleurs tropicales au premier plan salon at Finca Ventanas, Cabo Matapalo',
      title: 'Bouquet fleurs tropicales au premier plan salon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/branches-arbre-tropical-a-epines-coniques.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Branches arbre tropical a epines coniques à Finca Ventanas, Cabo Matapalo',
      title: 'Branches arbre tropical a epines coniques',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Branches arbre tropical a epines coniques at Finca Ventanas, Cabo Matapalo',
      title: 'Branches arbre tropical a epines coniques',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/coin-bureau-bois-dans-le-salon.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin bureau bois dans le salon à Finca Ventanas, Cabo Matapalo',
      title: 'Coin bureau bois dans le salon',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Coin bureau bois dans le salon at Finca Ventanas, Cabo Matapalo',
      title: 'Coin bureau bois dans le salon',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/coin-detente-salon-face-ocean-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Coin detente salon face ocean de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Coin detente salon face ocean de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Coin detente salon face ocean de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Coin detente salon face ocean de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/coin-lecture-fauteuil-cannage-coussin-corail-et-etagere.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Coin lecture fauteuil cannage coussin corail et etagere à Finca Ventanas, Cabo Matapalo',
      title: 'Coin lecture fauteuil cannage coussin corail et etagere',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Coin lecture fauteuil cannage coussin corail et etagere at Finca Ventanas, Cabo Matapalo',
      title: 'Coin lecture fauteuil cannage coussin corail et etagere',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/comptoir-bar-en-marbre-tabourets-bois-et-barbecue.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Comptoir bar en marbre tabourets bois et barbecue à Finca Ventanas, Cabo Matapalo',
      title: 'Comptoir bar en marbre tabourets bois et barbecue',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Comptoir bar en marbre tabourets bois et barbecue at Finca Ventanas, Cabo Matapalo',
      title: 'Comptoir bar en marbre tabourets bois et barbecue',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/coucher-de-soleil-brumeux-sur-jungle-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Coucher de soleil brumeux sur jungle et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Coucher de soleil brumeux sur jungle et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Coucher de soleil brumeux sur jungle et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Coucher de soleil brumeux sur jungle et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/detail-fleurs-violettes-et-jaunes-au-bord-de-piscine.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail fleurs violettes et jaunes au bord de piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Detail fleurs violettes et jaunes au bord de piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail fleurs violettes et jaunes au bord de piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Detail fleurs violettes et jaunes au bord de piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/detail-marches-bois-et-rampe-inox-escalier-exterieur.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Detail marches bois et rampe inox escalier exterieur à Finca Ventanas, Cabo Matapalo',
      title: 'Detail marches bois et rampe inox escalier exterieur',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Detail marches bois et rampe inox escalier exterieur at Finca Ventanas, Cabo Matapalo',
      title: 'Detail marches bois et rampe inox escalier exterieur',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/deux-ananas-et-noix-de-coco-sur-planche-en-bois.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Deux ananas et noix de coco sur planche en bois à Finca Ventanas, Cabo Matapalo',
      title: 'Deux ananas et noix de coco sur planche en bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Deux ananas et noix de coco sur planche en bois at Finca Ventanas, Cabo Matapalo',
      title: 'Deux ananas et noix de coco sur planche en bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/deux-fauteuils-a-bascule-sur-terrasse-couverte.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Deux fauteuils a bascule sur terrasse couverte à Finca Ventanas, Cabo Matapalo',
      title: 'Deux fauteuils a bascule sur terrasse couverte',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Deux fauteuils a bascule sur terrasse couverte at Finca Ventanas, Cabo Matapalo',
      title: 'Deux fauteuils a bascule sur terrasse couverte',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/entree-principale-escalier-et-luminaires-tresses.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Entree principale escalier et luminaires tresses à Finca Ventanas, Cabo Matapalo',
      title: 'Entree principale escalier et luminaires tresses',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Entree principale escalier et luminaires tresses at Finca Ventanas, Cabo Matapalo',
      title: 'Entree principale escalier et luminaires tresses',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/entree-principale-illuminee-de-nuit.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Entree principale illuminee de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Entree principale illuminee de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Entree principale illuminee de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Entree principale illuminee de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/escalier-exterieur-bois-rampe-inox-et-chaine-de-pluie.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Escalier exterieur bois rampe inox et chaine de pluie à Finca Ventanas, Cabo Matapalo',
      title: 'Escalier exterieur bois rampe inox et chaine de pluie',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Escalier exterieur bois rampe inox et chaine de pluie at Finca Ventanas, Cabo Matapalo',
      title: 'Escalier exterieur bois rampe inox et chaine de pluie',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/escalier-exterieur-en-bois-et-baie-vitree.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Escalier exterieur en bois et baie vitree à Finca Ventanas, Cabo Matapalo',
      title: 'Escalier exterieur en bois et baie vitree',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Escalier exterieur en bois et baie vitree at Finca Ventanas, Cabo Matapalo',
      title: 'Escalier exterieur en bois et baie vitree',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-arriere-villa-piscine-et-rancho.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade arriere villa piscine et rancho à Finca Ventanas, Cabo Matapalo',
      title: 'Facade arriere villa piscine et rancho',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade arriere villa piscine et rancho at Finca Ventanas, Cabo Matapalo',
      title: 'Facade arriere villa piscine et rancho',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-arriere-villa-rancho-et-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade arriere villa rancho et piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Facade arriere villa rancho et piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade arriere villa rancho et piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Facade arriere villa rancho et piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-centrale-villa-et-cascade-de-la-piscine.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Facade centrale villa et cascade de la piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Facade centrale villa et cascade de la piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade centrale villa et cascade de la piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Facade centrale villa et cascade de la piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-laterale-pavillon-deux-etages-et-palmiers.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade laterale pavillon deux etages et palmiers à Finca Ventanas, Cabo Matapalo',
      title: 'Facade laterale pavillon deux etages et palmiers',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade laterale pavillon deux etages et palmiers at Finca Ventanas, Cabo Matapalo',
      title: 'Facade laterale pavillon deux etages et palmiers',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-laterale-pavillon-pierre-et-crepi-blanc.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade laterale pavillon pierre et crepi blanc à Finca Ventanas, Cabo Matapalo',
      title: 'Facade laterale pavillon pierre et crepi blanc',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade laterale pavillon pierre et crepi blanc at Finca Ventanas, Cabo Matapalo',
      title: 'Facade laterale pavillon pierre et crepi blanc',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-principale-villa-escaliers-et-charpente-bois.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Facade principale villa escaliers et charpente bois à Finca Ventanas, Cabo Matapalo',
      title: 'Facade principale villa escaliers et charpente bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade principale villa escaliers et charpente bois at Finca Ventanas, Cabo Matapalo',
      title: 'Facade principale villa escaliers et charpente bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-villa-et-pavillon-derriere-fleurs-orange.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade villa et pavillon derriere fleurs orange à Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et pavillon derriere fleurs orange',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade villa et pavillon derriere fleurs orange at Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et pavillon derriere fleurs orange',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-villa-et-pavillon-illumines-au-crepuscule.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade villa et pavillon illumines au crepuscule à Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et pavillon illumines au crepuscule',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade villa et pavillon illumines au crepuscule at Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et pavillon illumines au crepuscule',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-villa-et-piscine-ciel-bleu.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade villa et piscine ciel bleu à Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et piscine ciel bleu',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade villa et piscine ciel bleu at Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa et piscine ciel bleu',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/facade-villa-face-a-la-piscine-et-cascade.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Facade villa face a la piscine et cascade à Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa face a la piscine et cascade',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Facade villa face a la piscine et cascade at Finca Ventanas, Cabo Matapalo',
      title: 'Facade villa face a la piscine et cascade',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/fauteuil-adirondack-sur-terrasse-vue-piscine-et-jungle.jpg',
    category: 'domaine',
    orientation: 'portrait',
    fr: {
      alt: 'Fauteuil adirondack sur terrasse vue piscine et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Fauteuil adirondack sur terrasse vue piscine et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Fauteuil adirondack sur terrasse vue piscine et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Fauteuil adirondack sur terrasse vue piscine et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/fauteuils-a-bascule-sur-terrasse-vers-baies-vitrees.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Fauteuils a bascule sur terrasse vers baies vitrees à Finca Ventanas, Cabo Matapalo',
      title: 'Fauteuils a bascule sur terrasse vers baies vitrees',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Fauteuils a bascule sur terrasse vers baies vitrees at Finca Ventanas, Cabo Matapalo',
      title: 'Fauteuils a bascule sur terrasse vers baies vitrees',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/gros-plan-lame-deau-cascade-de-la-piscine.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Gros plan lame deau cascade de la piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Gros plan lame deau cascade de la piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Gros plan lame deau cascade de la piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Gros plan lame deau cascade de la piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/groupe-de-poules-cou-nu-dans-le-poulailler.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Groupe de poules cou nu dans le poulailler à Finca Ventanas, Cabo Matapalo',
      title: 'Groupe de poules cou nu dans le poulailler',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Groupe de poules cou nu dans le poulailler at Finca Ventanas, Cabo Matapalo',
      title: 'Groupe de poules cou nu dans le poulailler',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/interieur-rancho-table-ronde-barbecue-et-vue-ocean.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Interieur rancho table ronde barbecue et vue ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Interieur rancho table ronde barbecue et vue ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Interieur rancho table ronde barbecue et vue ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Interieur rancho table ronde barbecue et vue ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/interieur-serre-potagere-plateforme-et-bacs.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Interieur serre potagere plateforme et bacs à Finca Ventanas, Cabo Matapalo',
      title: 'Interieur serre potagere plateforme et bacs',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Interieur serre potagere plateforme et bacs at Finca Ventanas, Cabo Matapalo',
      title: 'Interieur serre potagere plateforme et bacs',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/ocean-et-nuages-roses-a-travers-feuillage.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Ocean et nuages roses a travers feuillage à Finca Ventanas, Cabo Matapalo',
      title: 'Ocean et nuages roses a travers feuillage',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Ocean et nuages roses a travers feuillage at Finca Ventanas, Cabo Matapalo',
      title: 'Ocean et nuages roses a travers feuillage',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/oeufs-frais-du-poulailler-dans-bol-en-bois.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Oeufs frais du poulailler dans bol en bois à Finca Ventanas, Cabo Matapalo',
      title: 'Oeufs frais du poulailler dans bol en bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Oeufs frais du poulailler dans bol en bois at Finca Ventanas, Cabo Matapalo',
      title: 'Oeufs frais du poulailler dans bol en bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/panneaux-solaires-fleurs-tropicales-et-vue-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Panneaux solaires fleurs tropicales et vue ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Panneaux solaires fleurs tropicales et vue ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Panneaux solaires fleurs tropicales et vue ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Panneaux solaires fleurs tropicales et vue ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/papayer-charge-de-fruits-pres-du-toit-de-chaume.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Papayer charge de fruits pres du toit de chaume à Finca Ventanas, Cabo Matapalo',
      title: 'Papayer charge de fruits pres du toit de chaume',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Papayer charge de fruits pres du toit de chaume at Finca Ventanas, Cabo Matapalo',
      title: 'Papayer charge de fruits pres du toit de chaume',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/pavillon-deux-etages-avec-balcons-et-escalier.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Pavillon deux etages avec balcons et escalier à Finca Ventanas, Cabo Matapalo',
      title: 'Pavillon deux etages avec balcons et escalier',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Pavillon deux etages avec balcons et escalier at Finca Ventanas, Cabo Matapalo',
      title: 'Pavillon deux etages avec balcons et escalier',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/pavillon-deux-etages-illumine-au-crepuscule.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Pavillon deux etages illumine au crepuscule à Finca Ventanas, Cabo Matapalo',
      title: 'Pavillon deux etages illumine au crepuscule',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Pavillon deux etages illumine au crepuscule at Finca Ventanas, Cabo Matapalo',
      title: 'Pavillon deux etages illumine au crepuscule',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/perspective-symetrique-piscine-et-ocean-depuis-terrasse.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Perspective symetrique piscine et ocean depuis terrasse à Finca Ventanas, Cabo Matapalo',
      title: 'Perspective symetrique piscine et ocean depuis terrasse',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Perspective symetrique piscine et ocean depuis terrasse at Finca Ventanas, Cabo Matapalo',
      title: 'Perspective symetrique piscine et ocean depuis terrasse',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/piscine-face-a-ocean-et-jungle.jpg',
    category: 'domaine',
    orientation: 'portrait',
    fr: {
      alt: 'Piscine face a ocean et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Piscine face a ocean et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Piscine face a ocean et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Piscine face a ocean et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/piscine-miroir-et-rancho-face-ocean.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine miroir et rancho face ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Piscine miroir et rancho face ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Piscine miroir et rancho face ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Piscine miroir et rancho face ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/piscine-rancho-et-escaliers-vers-la-villa.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine rancho et escaliers vers la villa à Finca Ventanas, Cabo Matapalo',
      title: 'Piscine rancho et escaliers vers la villa',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Piscine rancho et escaliers vers la villa at Finca Ventanas, Cabo Matapalo',
      title: 'Piscine rancho et escaliers vers la villa',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/piscine-rancho-et-vue-ocean-depuis-escalier.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine rancho et vue ocean depuis escalier à Finca Ventanas, Cabo Matapalo',
      title: 'Piscine rancho et vue ocean depuis escalier',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Piscine rancho et vue ocean depuis escalier at Finca Ventanas, Cabo Matapalo',
      title: 'Piscine rancho et vue ocean depuis escalier',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/piscine-transats-et-rancho-vue-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Piscine transats et rancho vue jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Piscine transats et rancho vue jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Piscine transats et rancho vue jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Piscine transats et rancho vue jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/potager-sureleve-sous-serre-ouverte.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Potager sureleve sous serre ouverte à Finca Ventanas, Cabo Matapalo',
      title: 'Potager sureleve sous serre ouverte',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Potager sureleve sous serre ouverte at Finca Ventanas, Cabo Matapalo',
      title: 'Potager sureleve sous serre ouverte',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/poulailler-couvert-et-enclos.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Poulailler couvert et enclos à Finca Ventanas, Cabo Matapalo',
      title: 'Poulailler couvert et enclos',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Poulailler couvert et enclos at Finca Ventanas, Cabo Matapalo',
      title: 'Poulailler couvert et enclos',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/poulailler-et-chemin-de-dalles-dans-jardin.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Poulailler et chemin de dalles dans jardin à Finca Ventanas, Cabo Matapalo',
      title: 'Poulailler et chemin de dalles dans jardin',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Poulailler et chemin de dalles dans jardin at Finca Ventanas, Cabo Matapalo',
      title: 'Poulailler et chemin de dalles dans jardin',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/poule-blanche-dans-le-jardin-tropical.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Poule blanche dans le jardin tropical à Finca Ventanas, Cabo Matapalo',
      title: 'Poule blanche dans le jardin tropical',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Poule blanche dans le jardin tropical at Finca Ventanas, Cabo Matapalo',
      title: 'Poule blanche dans le jardin tropical',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/poules-en-liberte-dans-jardin-tropical.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Poules en liberte dans jardin tropical à Finca Ventanas, Cabo Matapalo',
      title: 'Poules en liberte dans jardin tropical',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Poules en liberte dans jardin tropical at Finca Ventanas, Cabo Matapalo',
      title: 'Poules en liberte dans jardin tropical',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/poules-rousses-dans-lenclos-du-poulailler.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Poules rousses dans lenclos du poulailler à Finca Ventanas, Cabo Matapalo',
      title: 'Poules rousses dans lenclos du poulailler',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Poules rousses dans lenclos du poulailler at Finca Ventanas, Cabo Matapalo',
      title: 'Poules rousses dans lenclos du poulailler',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/rancho-bar-exterieur-et-salon-bord-de-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Rancho bar exterieur et salon bord de piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Rancho bar exterieur et salon bord de piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Rancho bar exterieur et salon bord de piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Rancho bar exterieur et salon bord de piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/rancho-cuisine-exterieure-et-coin-repas-bord-piscine.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Rancho cuisine exterieure et coin repas bord piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Rancho cuisine exterieure et coin repas bord piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Rancho cuisine exterieure et coin repas bord piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Rancho cuisine exterieure et coin repas bord piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/rancho-fauteuils-et-cuisine-exterieure-bord-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Rancho fauteuils et cuisine exterieure bord piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Rancho fauteuils et cuisine exterieure bord piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Rancho fauteuils et cuisine exterieure bord piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Rancho fauteuils et cuisine exterieure bord piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salle-a-manger-bois-et-cuisine-ouverte-luminaires-tresses.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle a manger bois et cuisine ouverte luminaires tresses à Finca Ventanas, Cabo Matapalo',
      title: 'Salle a manger bois et cuisine ouverte luminaires tresses',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salle a manger bois et cuisine ouverte luminaires tresses at Finca Ventanas, Cabo Matapalo',
      title: 'Salle a manger bois et cuisine ouverte luminaires tresses',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salle-a-manger-et-ilot-cuisine-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salle a manger et ilot cuisine de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Salle a manger et ilot cuisine de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salle a manger et ilot cuisine de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Salle a manger et ilot cuisine de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-colonnes-bois-et-cuisine-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salon colonnes bois et cuisine de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Salon colonnes bois et cuisine de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon colonnes bois et cuisine de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Salon colonnes bois et cuisine de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-detente-et-rancho-bar-au-bord-de-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salon detente et rancho bar au bord de piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Salon detente et rancho bar au bord de piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon detente et rancho bar au bord de piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Salon detente et rancho bar au bord de piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-et-cuisine-ouverte-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salon et cuisine ouverte de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Salon et cuisine ouverte de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon et cuisine ouverte de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Salon et cuisine ouverte de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-et-cuisine-ouverte-plafond-cathedrale-en-bois.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salon et cuisine ouverte plafond cathedrale en bois à Finca Ventanas, Cabo Matapalo',
      title: 'Salon et cuisine ouverte plafond cathedrale en bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon et cuisine ouverte plafond cathedrale en bois at Finca Ventanas, Cabo Matapalo',
      title: 'Salon et cuisine ouverte plafond cathedrale en bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-fauteuil-rotin-et-vue-salle-a-manger.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Salon fauteuil rotin et vue salle a manger à Finca Ventanas, Cabo Matapalo',
      title: 'Salon fauteuil rotin et vue salle a manger',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon fauteuil rotin et vue salle a manger at Finca Ventanas, Cabo Matapalo',
      title: 'Salon fauteuil rotin et vue salle a manger',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/salon-salle-a-manger-vue-ocean-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Salon salle a manger vue ocean de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Salon salle a manger vue ocean de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Salon salle a manger vue ocean de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Salon salle a manger vue ocean de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/serre-potagere-a-toit-cintre-et-bacs-en-bois.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Serre potagere a toit cintre et bacs en bois à Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere a toit cintre et bacs en bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Serre potagere a toit cintre et bacs en bois at Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere a toit cintre et bacs en bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/serre-potagere-entouree-de-vegetation-tropicale.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Serre potagere entouree de vegetation tropicale à Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere entouree de vegetation tropicale',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Serre potagere entouree de vegetation tropicale at Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere entouree de vegetation tropicale',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/serre-potagere-et-jardin-depuis-la-piscine.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Serre potagere et jardin depuis la piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere et jardin depuis la piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Serre potagere et jardin depuis la piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere et jardin depuis la piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/serre-potagere-vue-de-face-avec-bacs-bois.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Serre potagere vue de face avec bacs bois à Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere vue de face avec bacs bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Serre potagere vue de face avec bacs bois at Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere vue de face avec bacs bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/serre-potagere-vue-de-trois-quarts-et-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Serre potagere vue de trois quarts et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere vue de trois quarts et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Serre potagere vue de trois quarts et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Serre potagere vue de trois quarts et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/terrasse-couverte-fauteuils-adirondack-et-vue-rancho.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Terrasse couverte fauteuils adirondack et vue rancho à Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse couverte fauteuils adirondack et vue rancho',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Terrasse couverte fauteuils adirondack et vue rancho at Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse couverte fauteuils adirondack et vue rancho',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/terrasse-couverte-longeant-les-baies-vitrees-ouvertes.jpg',
    category: 'exterieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Terrasse couverte longeant les baies vitrees ouvertes à Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse couverte longeant les baies vitrees ouvertes',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Terrasse couverte longeant les baies vitrees ouvertes at Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse couverte longeant les baies vitrees ouvertes',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/terrasse-piscine-escaliers-et-charpente-bois.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Terrasse piscine escaliers et charpente bois à Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse piscine escaliers et charpente bois',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Terrasse piscine escaliers et charpente bois at Finca Ventanas, Cabo Matapalo',
      title: 'Terrasse piscine escaliers et charpente bois',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/transats-au-bord-de-la-piscine-vue-ocean.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Transats au bord de la piscine vue ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Transats au bord de la piscine vue ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Transats au bord de la piscine vue ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Transats au bord de la piscine vue ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/transats-bois-coussins-blancs-au-bord-de-piscine.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Transats bois coussins blancs au bord de piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Transats bois coussins blancs au bord de piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Transats bois coussins blancs au bord de piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Transats bois coussins blancs au bord de piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/transats-en-plongee-face-ocean-et-jungle.jpg',
    category: 'domaine',
    orientation: 'portrait',
    fr: {
      alt: 'Transats en plongee face ocean et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Transats en plongee face ocean et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Transats en plongee face ocean et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Transats en plongee face ocean et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/tronc-arbre-tropical-couvert-depines-gros-plan.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Tronc arbre tropical couvert depines gros plan à Finca Ventanas, Cabo Matapalo',
      title: 'Tronc arbre tropical couvert depines gros plan',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Tronc arbre tropical couvert depines gros plan at Finca Ventanas, Cabo Matapalo',
      title: 'Tronc arbre tropical couvert depines gros plan',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/villa-piscine-et-brume-dans-jungle-au-crepuscule.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Villa piscine et brume dans jungle au crepuscule à Finca Ventanas, Cabo Matapalo',
      title: 'Villa piscine et brume dans jungle au crepuscule',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Villa piscine et brume dans jungle au crepuscule at Finca Ventanas, Cabo Matapalo',
      title: 'Villa piscine et brume dans jungle au crepuscule',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/villa-piscine-et-rancho-depuis-jardin.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Villa piscine et rancho depuis jardin à Finca Ventanas, Cabo Matapalo',
      title: 'Villa piscine et rancho depuis jardin',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Villa piscine et rancho depuis jardin at Finca Ventanas, Cabo Matapalo',
      title: 'Villa piscine et rancho depuis jardin',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-bacs-potager-sous-abri.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne bacs potager sous abri à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne bacs potager sous abri',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne bacs potager sous abri at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne bacs potager sous abri',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-piscine-et-terrasse.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne piscine et terrasse à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne piscine et terrasse',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne piscine et terrasse at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne piscine et terrasse',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-serre-potagere-face-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne serre potagere face ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne serre potagere face ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne serre potagere face ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne serre potagere face ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-verticale-propriete-panneaux-solaires-et-serre.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne verticale propriete panneaux solaires et serre à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale propriete panneaux solaires et serre',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne verticale propriete panneaux solaires et serre at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale propriete panneaux solaires et serre',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-verticale-toiture-villa-et-piscine.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne verticale toiture villa et piscine à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale toiture villa et piscine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne verticale toiture villa et piscine at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale toiture villa et piscine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-aerienne-verticale-villa-piscine-et-serre.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue aerienne verticale villa piscine et serre à Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale villa piscine et serre',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue aerienne verticale villa piscine et serre at Finca Ventanas, Cabo Matapalo',
      title: 'Vue aerienne verticale villa piscine et serre',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-depuis-table-du-rancho-vers-piscine-et-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue depuis table du rancho vers piscine et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue depuis table du rancho vers piscine et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue depuis table du rancho vers piscine et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue depuis table du rancho vers piscine et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-cote-sauvage-jungle-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone cote sauvage jungle et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone cote sauvage jungle et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone cote sauvage jungle et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone cote sauvage jungle et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-crepuscule-dore-sur-cote-et-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone crepuscule dore sur cote et jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone crepuscule dore sur cote et jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone crepuscule dore sur cote et jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone crepuscule dore sur cote et jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-domaine-complet-bungalows-et-panneaux-solaires.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone domaine complet bungalows et panneaux solaires à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone domaine complet bungalows et panneaux solaires',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone domaine complet bungalows et panneaux solaires at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone domaine complet bungalows et panneaux solaires',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-foret-brumeuse-et-cote-lointaine.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone foret brumeuse et cote lointaine à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone foret brumeuse et cote lointaine',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone foret brumeuse et cote lointaine at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone foret brumeuse et cote lointaine',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-ocean-et-nuages-au-crepuscule.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone ocean et nuages au crepuscule à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone ocean et nuages au crepuscule',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone ocean et nuages au crepuscule at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone ocean et nuages au crepuscule',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-ocean-et-nuages-au-dessus-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone ocean et nuages au dessus jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone ocean et nuages au dessus jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone ocean et nuages au dessus jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone ocean et nuages au dessus jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-plongee-villa-piscine-et-panneaux-solaires.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone plongee villa piscine et panneaux solaires à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone plongee villa piscine et panneaux solaires',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone plongee villa piscine et panneaux solaires at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone plongee villa piscine et panneaux solaires',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-propriete-et-bungalows-dans-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone propriete et bungalows dans jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone propriete et bungalows dans jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone propriete et bungalows dans jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone propriete et bungalows dans jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-rapprochee-villa-piscine-et-panneaux-solaires.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone rapprochee villa piscine et panneaux solaires à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone rapprochee villa piscine et panneaux solaires',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone rapprochee villa piscine et panneaux solaires at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone rapprochee villa piscine et panneaux solaires',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-toits-piscine-panneaux-solaires-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone toits piscine panneaux solaires et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone toits piscine panneaux solaires et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone toits piscine panneaux solaires et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone toits piscine panneaux solaires et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-toits-villa-entre-palmiers-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone toits villa entre palmiers et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone toits villa entre palmiers et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone toits villa entre palmiers et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone toits villa entre palmiers et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-villa-brume-matinale-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone villa brume matinale et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa brume matinale et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone villa brume matinale et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa brume matinale et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-villa-dans-foret-face-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone villa dans foret face ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa dans foret face ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone villa dans foret face ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa dans foret face ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-villa-et-bungalows-entoures-de-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone villa et bungalows entoures de jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa et bungalows entoures de jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone villa et bungalows entoures de jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa et bungalows entoures de jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-villa-et-serre-face-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone villa et serre face ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa et serre face ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone villa et serre face ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa et serre face ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-drone-villa-jungle-et-cote.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue drone villa jungle et cote à Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa jungle et cote',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue drone villa jungle et cote at Finca Ventanas, Cabo Matapalo',
      title: 'Vue drone villa jungle et cote',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-ensemble-cuisine-exterieure-table-ronde-et-douche.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue ensemble cuisine exterieure table ronde et douche à Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble cuisine exterieure table ronde et douche',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue ensemble cuisine exterieure table ronde et douche at Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble cuisine exterieure table ronde et douche',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-ensemble-villa-piscine-et-rancho-dans-jungle.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue ensemble villa piscine et rancho dans jungle à Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble villa piscine et rancho dans jungle',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue ensemble villa piscine et rancho dans jungle at Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble villa piscine et rancho dans jungle',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-ensemble-villa-rancho-et-jardin-fleurissant.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue ensemble villa rancho et jardin fleurissant à Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble villa rancho et jardin fleurissant',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue ensemble villa rancho et jardin fleurissant at Finca Ventanas, Cabo Matapalo',
      title: 'Vue ensemble villa rancho et jardin fleurissant',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-frontale-symetrique-villa-piscine-et-rancho.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue frontale symetrique villa piscine et rancho à Finca Ventanas, Cabo Matapalo',
      title: 'Vue frontale symetrique villa piscine et rancho',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue frontale symetrique villa piscine et rancho at Finca Ventanas, Cabo Matapalo',
      title: 'Vue frontale symetrique villa piscine et rancho',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-ocean-et-canopee-depuis-terrasse.jpg',
    category: 'exterieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue ocean et canopee depuis terrasse à Finca Ventanas, Cabo Matapalo',
      title: 'Vue ocean et canopee depuis terrasse',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue ocean et canopee depuis terrasse at Finca Ventanas, Cabo Matapalo',
      title: 'Vue ocean et canopee depuis terrasse',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-piscine-panneaux-solaires-et-ocean.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue piscine panneaux solaires et ocean à Finca Ventanas, Cabo Matapalo',
      title: 'Vue piscine panneaux solaires et ocean',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue piscine panneaux solaires et ocean at Finca Ventanas, Cabo Matapalo',
      title: 'Vue piscine panneaux solaires et ocean',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-salle-a-manger-vers-salon-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue salle a manger vers salon de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Vue salle a manger vers salon de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue salle a manger vers salon de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Vue salle a manger vers salon de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-salle-a-manger-vers-salon-et-baies-vitrees.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue salle a manger vers salon et baies vitrees à Finca Ventanas, Cabo Matapalo',
      title: 'Vue salle a manger vers salon et baies vitrees',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue salle a manger vers salon et baies vitrees at Finca Ventanas, Cabo Matapalo',
      title: 'Vue salle a manger vers salon et baies vitrees',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-salon-baie-vitree-et-ocean-de-nuit.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue salon baie vitree et ocean de nuit à Finca Ventanas, Cabo Matapalo',
      title: 'Vue salon baie vitree et ocean de nuit',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue salon baie vitree et ocean de nuit at Finca Ventanas, Cabo Matapalo',
      title: 'Vue salon baie vitree et ocean de nuit',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-sur-bungalow-et-poulailler-depuis-la-serre.jpg',
    category: 'interieurs',
    orientation: 'landscape',
    fr: {
      alt: 'Vue sur bungalow et poulailler depuis la serre à Finca Ventanas, Cabo Matapalo',
      title: 'Vue sur bungalow et poulailler depuis la serre',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue sur bungalow et poulailler depuis la serre at Finca Ventanas, Cabo Matapalo',
      title: 'Vue sur bungalow et poulailler depuis la serre',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-sur-la-villa-depuis-interieur-serre-potagere.jpg',
    category: 'interieurs',
    orientation: 'portrait',
    fr: {
      alt: 'Vue sur la villa depuis interieur serre potagere à Finca Ventanas, Cabo Matapalo',
      title: 'Vue sur la villa depuis interieur serre potagere',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue sur la villa depuis interieur serre potagere at Finca Ventanas, Cabo Matapalo',
      title: 'Vue sur la villa depuis interieur serre potagere',
      subtitle: 'Finca Ventanas · Osa Peninsula',
    },
  },
  {
    src: '/images/gallery/vue-zenithale-toiture-villa-piscine-et-rancho-crepuscule.jpg',
    category: 'domaine',
    orientation: 'landscape',
    fr: {
      alt: 'Vue zenithale toiture villa piscine et rancho crepuscule à Finca Ventanas, Cabo Matapalo',
      title: 'Vue zenithale toiture villa piscine et rancho crepuscule',
      subtitle: 'Finca Ventanas · Péninsule d’Osa',
    },
    en: {
      alt: 'Vue zenithale toiture villa piscine et rancho crepuscule at Finca Ventanas, Cabo Matapalo',
      title: 'Vue zenithale toiture villa piscine et rancho crepuscule',
      subtitle: 'Finca Ventanas · Osa Peninsula',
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

const FAQ_BY_LOCALE: Record<Locale, FaqItem[]> = {
  fr: [
    {
      id: 'getting-there',
      question: 'Comment rejoindre Finca Ventanas depuis San José (SJO) ?',
      answer:
        'L’option la plus rapide est un vol intérieur de moins de 45 minutes entre l’aéroport international de San José (SJO) et Puerto Jiménez, suivi d’environ 40 minutes sur la route 245 vers Carate jusqu’à Cabo Matapalo. Il est aussi possible de venir par la route en 6 à 7 heures via l’autoroute panaméricaine et la côte Pacifique Sud.',
    },
    {
      id: 'four-by-four',
      question: 'Faut-il un véhicule 4x4 pour séjourner à Cabo Matapalo ?',
      answer:
        'Un véhicule 4x4 est recommandé pour emprunter la route 245 vers Carate et l’accès à la propriété, en particulier pendant la saison verte (mai à novembre). Vous pouvez louer un 4x4 directement à l’aérodrome de Puerto Jiménez ou réserver un taxi local.',
    },
    {
      id: 'beaches-corcovado',
      question:
        'À quelle distance se trouvent les plages de surf et le parc national de Corcovado ?',
      answer:
        'Les plages sauvages et spots de surf de Cabo Matapalo sont à 10 minutes en voiture de la villa, et l’accès vers le parc national de Corcovado se situe à environ 30 minutes.',
    },
    {
      id: 'climate-autonomy',
      question: 'Comment vit-on le climat à la villa toute l’année ?',
      answer:
        'Perchée à 335 m d’altitude au-dessus de l’océan Pacifique, Finca Ventanas bénéficie d’une brise océanique constante qui traverse ses espaces ouverts du matin au soir. La propriété fonctionne en autonomie grâce à son système solaire et à son puits d’eau pure, et sa piscine est traitée écologiquement au peroxyde d’hydrogène (sans chlore), dans le respect du corps et de la nature.',
    },
    {
      id: 'wildlife-whales',
      question:
        'Quelle est la meilleure période pour observer la faune et les baleines à bosse ?',
      answer:
        'Les quatre espèces de singes de la péninsule d’Osa (hurleurs, capucins, atèles et saïmiris), les toucans, les perroquets et les pizotes vivent toute l’année autour des sentiers de la villa. Les baleines à bosse longent la côte pacifique d’août à octobre.',
    },
    {
      id: 'included-min-stay',
      question:
        'Que comprend la location privative et quelle est la durée minimum de séjour ?',
      answer:
        'Finca Ventanas est louée exclusivement dans son intégralité pour un maximum de 6 voyageurs (1 master suite dans la villa principale et 2 suites indépendantes dans la casita attenante). Les tarifs (890 $ USD/nuit en Haute Saison de décembre à avril, 690 $ USD/nuit en Saison Verte de mai à novembre ; 3 nuits minimum toute l’année) incluent le ménage quotidien, le linge en lin biologique, l’entretien de la piscine à débordement (traitée écologiquement au peroxyde d’hydrogène, sans chlore) et l’accompagnement de notre conciergerie locale.',
    },
    {
      id: 'groceries-dining',
      question: 'Comment s’organiser pour les courses et les repas sur place ?',
      answer:
        'La villa dispose d’une grande cuisine ouverte équipée et chaque suite possède son frigidaire privé et un coin café/thé. Sur place, un poulailler abrite des poules élevées en plein air avec une nourriture de grande qualité pour des œufs frais tous les matins, et le jardin donne fruits, légumes et herbes selon la saison. Vous pouvez aussi faire vos courses au supermarché BM de Puerto Jiménez, demander notre service de courses livrées ou un chef privé à domicile, ou réserver une table dans les lodges voisins.',
    },
    {
      id: 'payment-cancellation',
      question:
        'Comment fonctionnent le paiement en ligne, l’acompte et l’annulation ?',
      answer:
        'Aucun débit n’est effectué lors de votre demande de disponibilité. Une fois vos dates confirmées, vous recevez un lien sécurisé pour régler un acompte de 50 % au choix par Stripe (carte bancaire, Apple Pay, Google Pay ou compte bancaire américain ACH) ou par virement Wise (compte USD ou IBAN EUR SEPA). Le solde des 50 % restants est exigible 30 jours avant l’arrivée. Toute annulation jusqu’à 30 jours avant la date d’arrivée est intégralement remboursée.',
    },
  ],
  en: [
    {
      id: 'getting-there',
      question: 'How do I get to Finca Ventanas from San José (SJO)?',
      answer:
        'The fastest option is a domestic flight of under 45 minutes from San José International Airport (SJO) to Puerto Jiménez, followed by a 40-minute drive along Route 245 toward Carate to Cabo Matapalo. You can also drive from San José in 6 to 7 hours via the Pan-American Highway and South Pacific coast.',
    },
    {
      id: 'four-by-four',
      question: 'Do I need a 4x4 vehicle in Cabo Matapalo?',
      answer:
        'Yes, a 4x4 is recommended for Route 245 toward Carate and the driveway to the property, especially during Green Season (May through November). Rental 4x4s can be delivered right to the Puerto Jiménez airstrip, or we can arrange a local taxi transfer.',
    },
    {
      id: 'beaches-corcovado',
      question:
        'How far is the villa from surf beaches and Corcovado National Park?',
      answer:
        'Cabo Matapalo’s wild beaches and renowned surf breaks are 10 minutes away by car, and the gateway toward Corcovado National Park is about 30 minutes away.',
    },
    {
      id: 'climate-autonomy',
      question: 'What is the climate like at the villa year-round?',
      answer:
        'Perched at 1,100 feet (335 m) above the Pacific Ocean, Finca Ventanas catches a steady ocean breeze that keeps its open-plan living spaces cool and comfortable all day long. The estate runs off-grid on its own solar panel system and pure deep-well water, and its pool is ecologically treated with hydrogen peroxide (chlorine-free), respecting both the body and nature.',
    },
    {
      id: 'wildlife-whales',
      question:
        'When is the best time to see humpback whales and Osa Peninsula wildlife?',
      answer:
        'All four monkey species of the Osa Peninsula (howler, capuchin, spider, and squirrel monkeys), along with toucans, parrots, and coatis, live around the villa’s trails year-round. Humpback whales migrate along the Pacific coast from August to October.',
    },
    {
      id: 'included-min-stay',
      question:
        'What is included in a full-villa rental, and what is the minimum stay?',
      answer:
        'Finca Ventanas is rented exclusively as a private estate for up to 6 guests (1 master suite in the main villa plus 2 independent suites in the adjacent two-story casita). Rates ($890 USD/night in High Season Dec–Apr, $690 USD/night in Green Season May–Nov; 3-night minimum year-round) include daily housekeeping, organic linen bedding, infinity pool maintenance (ecologically treated with hydrogen peroxide, chlorine-free), and local concierge support.',
    },
    {
      id: 'groceries-dining',
      question: 'How do groceries, dining, and private chef services work?',
      answer:
        'The villa features a fully equipped open kitchen, and each suite has its own private fridge and coffee/tea station. On the estate, a coop of free-range hens fed top-quality feed provides fresh eggs every morning, and the garden grows seasonal fruits, vegetables, and herbs. Guests can also stock up at the BM supermarket in Puerto Jiménez, request our grocery delivery or private in-villa chef service, or book breakfast, lunch, or dinner at nearby Cabo Matapalo lodges.',
    },
    {
      id: 'payment-cancellation',
      question: 'How do online payment, deposit, and cancellation work?',
      answer:
        'No payment is charged when you submit an availability request. Once we confirm your dates, we email a secure link to settle a 50% deposit via Stripe (credit/debit card, Apple Pay, Google Pay, or US bank ACH) or Wise bank transfer (USD account or EUR SEPA IBAN). The remaining 50% balance is due 30 days before check-in. Cancellations made up to 30 days before arrival receive a full refund.',
    },
  ],
};

export function getFaqItems(locale: Locale): FaqItem[] {
  return FAQ_BY_LOCALE[locale];
}

export interface VillaPageData {
  villaStats: VillaStat[];
  rooms: RoomItem[];
  commonSpaces: CommonSpace[];
  wellnessPillars: WellnessPillar[];
  culinaryMoments: CulinaryMoment[];
  seasonalRates: SeasonalRate[];
  galleryCategories: { id: 'all' | GalleryCategory; label: string }[];
  galleryPhotos: GalleryPhoto[];
  faqItems: FaqItem[];
}

export function getVillaPageData(locale: Locale): VillaPageData {
  return {
    villaStats: getVillaStats(locale),
    rooms: getRooms(locale),
    commonSpaces: getCommonSpaces(locale),
    wellnessPillars: getWellnessPillars(locale),
    culinaryMoments: getCulinaryMoments(locale),
    seasonalRates: getSeasonalRates(locale),
    galleryCategories: getGalleryCategories(locale),
    galleryPhotos: getGalleryPhotos(locale),
    faqItems: getFaqItems(locale),
  };
}
