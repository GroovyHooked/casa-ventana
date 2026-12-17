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

export interface GalleryPhoto {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export const VILLA_STATS = [
  { label: 'Chambres privatives', value: '03', detail: 'Suites indépendantes' },
  { label: 'Capacité d’accueil', value: '06', detail: 'Voyageurs maximum' },
  { label: 'Piscine à débordement', value: '14 m', detail: 'Face à l’océan Pacifique' },
  { label: 'Localisation', value: 'Matapalo', detail: 'Puntarenas, Costa Rica' },
];

export const ROOMS: RoomItem[] = [
  {
    id: 'suite-ocean',
    indexLabel: 'Chambre 01',
    levelLabel: 'Niveau supérieur · Vue mer panoramique',
    name: 'Suite Océan',
    viewLabel: 'Vue mer panoramique',
    shortDescription:
      'Une suite lumineuse ouverte sur une terrasse privée face aux vagues du Pacifique.',
    longDescription:
      'Ouverte sur une vaste terrasse privée face au Pacifique, la Suite Océan conjugue lit king-size en teck, brise marine et salle de bain minérale à ciel ouvert.',
    capacity: '2 voyageurs',
    surface: '42 m²',
    bedding: 'Lit King-size en teck',
    highlight: 'Douche extérieure minérale',
    specs: ['Lit King-size', '42 m² · 2 voyageurs', 'Terrasse privée', 'Douche extérieure'],
    image: '/images/room_ocean.jpg',
    imageAlt: 'Suite Océan avec lit king-size en teck et terrasse face au Pacifique',
  },
  {
    id: 'chambre-canopee',
    indexLabel: 'Chambre 02',
    levelLabel: 'Côté forêt tropicale · Immersion jungle',
    name: 'Chambre Canopée',
    viewLabel: 'Forêt tropicale',
    shortDescription:
      'Entourée par la forêt tropicale, entre bois précieux et lumière filtrée par les palmes.',
    longDescription:
      "Baignée d'une lumière douce filtrée par les palmes, cette chambre enveloppante offre une vue directe sur la forêt tropicale et le chant matinal des toucans.",
    capacity: '2 voyageurs',
    surface: '34 m²',
    bedding: 'Lit Queen-size en cèdre',
    highlight: 'Terrasse ombragée',
    specs: ['Lit Queen-size', '34 m² · 2 voyageurs', 'Terrasse ombragée', 'Brise naturelle'],
    image: '/images/room_canopy.jpg',
    imageAlt: 'Chambre Canopée entourée par la forêt tropicale de Matapalo',
  },
  {
    id: 'pavillon-piscine',
    indexLabel: 'Chambre 03',
    levelLabel: 'Bord de piscine · Accès direct',
    name: 'Pavillon Piscine',
    viewLabel: 'Piscine privée',
    shortDescription:
      'Accès direct à la piscine à débordement et au deck en teck ombragé face au jardin.',
    longDescription:
      "De plain-pied sur le deck en teck, le Pavillon Piscine permet de plonger dans le bassin à débordement dès le réveil, à l'abri d'une végétation luxuriante.",
    capacity: '2 voyageurs',
    surface: '38 m²',
    bedding: 'King ou 2 lits simples',
    highlight: 'Deck en teck privatif',
    specs: ['King ou 2 lits simples', '38 m² · 2 voyageurs', 'Accès direct piscine', 'Deck en teck'],
    image: '/images/room_pool.jpg',
    imageAlt: 'Pavillon Piscine avec accès direct au deck en teck et bassin à débordement',
  },
];

export const COMMON_SPACES = [
  {
    id: 'grand-salon',
    number: '01',
    title: 'Grand Salon Ouvert',
    dimensions: '85 m² · Ventilation transversale',
    description:
      "Salon ventilé naturellement, grande table en bois massif et cuisine équipée ouverte sur l'horizon.",
    image: '/images/about_villa.jpg',
    imageAlt: 'Véranda et grand salon ouvert sur la canopée tropicale à Casa Ventana',
  },
  {
    id: 'piscine-debordement',
    number: '02',
    title: 'Piscine à Débordement',
    dimensions: '14 m × 4 m · Eau salée',
    description:
      'Bassin de 14 mètres face à la mer, bains de soleil en teck et douche extérieure sous les palmiers.',
    image: '/images/hero_villa.jpg',
    imageAlt: 'Piscine à débordement et terrasse en teck face à l’océan Pacifique',
  },
];

export const WELLNESS_PILLARS = [
  {
    id: 'nage',
    step: '01 — Nage à l’aube',
    title: 'Nage à l’aube',
    description:
      'Plongez dans la piscine à débordement avant que la côte ne s’éveille.',
  },
  {
    id: 'souffle',
    step: '02 — Souffle & canopée',
    title: 'Souffle & canopée',
    description:
      'Des séances de yoga et de respiration bercées par les sons de la jungle.',
  },
  {
    id: 'soins',
    step: '03 — Soins sur mesure',
    title: 'Soins sur mesure',
    description:
      'Des rituels bien-être inspirés par la nature de Puntarenas.',
  },
];

export const CULINARY_MOMENTS = [
  {
    time: '07:30 — Matinée tropicale',
    title: 'Café de Tarrazú & fruits cueillis à l’aube',
    detail: 'Papaye, mangue verte, pain au levain maison et jus pressés sur la véranda.',
  },
  {
    time: '13:00 — Déjeuner au bord de l’eau',
    title: 'Ceviche du matin & herbes du jardin',
    detail: 'Pêche locale de Quepos, citron vert de Matapalo, avocat et coriandre fraîche.',
  },
  {
    time: '18:30 — Table du crépuscule',
    title: 'Dîner en plein air face au Pacifique',
    detail: 'Cuisine au feu de bois par notre chef privé, servi sous les palmiers à la bougie.',
  },
];

export const SEASONAL_RATES = [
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
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/hero_villa.jpg',
    alt: 'Vue extérieure de Casa Ventana à Matapalo avec piscine à débordement et forêt tropicale',
    title: 'Casa Ventana — Vue panoramique',
    subtitle: 'Piscine à débordement de 14 m face à l’océan Pacifique',
  },
  {
    src: '/images/about_villa.jpg',
    alt: 'Véranda ouverte en teck et pierre calcaire entourée de forêt tropicale',
    title: 'La Véranda & Grand Salon',
    subtitle: 'Architecture ouverte entre bois précieux et canopée',
  },
  {
    src: '/images/room_ocean.jpg',
    alt: 'Suite Océan avec lit king-size et terrasse face aux vagues du Pacifique',
    title: 'Suite Océan · 42 m²',
    subtitle: 'Niveau supérieur avec terrasse privée vue mer',
  },
  {
    src: '/images/room_canopy.jpg',
    alt: 'Chambre Canopée entourée par la forêt tropicale de Matapalo',
    title: 'Chambre Canopée · 34 m²',
    subtitle: 'Immersion au cœur des palmes et de la forêt tropicale',
  },
  {
    src: '/images/room_pool.jpg',
    alt: 'Pavillon Piscine ouvrant directement sur le deck en teck',
    title: 'Pavillon Piscine · 38 m²',
    subtitle: 'Accès direct de plain-pied au bassin à débordement',
  },
  {
    src: '/images/dining_table.jpg',
    alt: 'Table dressée en plein air sous les palmiers à Casa Ventana au coucher du soleil',
    title: 'Art de vivre & Table en plein air',
    subtitle: 'Dîners privés face à l’horizon de Matapalo',
  },
];
