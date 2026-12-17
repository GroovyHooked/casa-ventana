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

export const VILLA_STATS = [
  { label: 'Chambres indépendantes', value: '03', detail: '1 principale · 2 supplémentaires' },
  { label: 'Premières plages', value: '5–10 min', detail: 'En voiture · Vue océan & piscine' },
  { label: 'Énergie & Eau', value: '100 %', detail: 'Panneaux solaires & eau de puits pure' },
  { label: 'Localisation', value: 'Matapalo', detail: 'Puntarenas · Parc protégé voisin' },
];

export const ROOMS: RoomItem[] = [
  {
    id: 'suite-ocean',
    indexLabel: 'Chambre principale',
    levelLabel: 'Vue océan · Grande salle de bain & indépendance',
    name: 'Suite Principale',
    viewLabel: 'Vue océan',
    shortDescription:
      'Chambre principale spacieuse face à l’océan avec grande salle de bain, grande douche, frigidaire et coin café/thé.',
    longDescription:
      'La chambre principale de Casa Ventana s’ouvre face à l’océan Pacifique dans une brise permanente. Elle dispose d’une grande salle de bain avec grande douche, d’un frigidaire privé et de tout le nécessaire pour préparer votre café ou votre thé en toute indépendance.',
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
    imageAlt: 'Suite Principale de Casa Ventana avec lit king-size en teck et vue sur l’océan',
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
];

export const COMMON_SPACES = [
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
];

export const WELLNESS_PILLARS = [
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
];

export const CULINARY_MOMENTS = [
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

export const GALLERY_CATEGORIES: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Toutes les photos' },
  { id: 'exterieurs', label: 'Extérieurs & Piscine' },
  { id: 'interieurs', label: 'Intérieurs & Détails' },
  { id: 'domaine', label: 'Domaine & Alentours' },
];

export const GALLERY_SHOWCASE_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/gallery/villa-crepuscule-piscine.jpg',
    alt: 'Façade de Casa Ventana au crépuscule avec piscine à débordement et transats',
    title: 'La villa au crépuscule',
    subtitle: 'Piscine à débordement et façade illuminée face au jardin',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/villa-jour-facade-piscine.jpg',
    alt: 'Vue d’ensemble en plein jour de Casa Ventana, du rancho, de la casita et de la piscine',
    title: 'Vue d’ensemble en plein jour',
    subtitle: 'Villa principale, pavillon invité, rancho et bassin à débordement',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/villa-crepuscule-jardin.jpg',
    alt: 'Casa Ventana et son jardin tropical à la tombée du jour avec le rancho éclairé',
    title: 'Jardin tropical & Rancho',
    subtitle: 'Espace barbecue et détente sous toit de palme à l’heure bleue',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/entree-generale-palapa.jpg',
    alt: 'Entrée sous grande palapa en bois et végétation tropicale à Casa Ventana',
    title: 'Arrivée sous la palapa',
    subtitle: 'Charpente en bois tropical et suspensions tressées',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/entree-palapa-porte.jpg',
    alt: 'Porche d’entrée couvert menant à la porte monumentale en bois massif',
    title: 'Porche & porte en bois massif',
    subtitle: 'Passage abrité entre palmiers et plantes tropicales',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/entree-vue-traversante-ocean.jpg',
    alt: 'Perspective traversante depuis l’entrée vers l’océan Pacifique et les fauteuils en bois',
    title: 'La fenêtre sur le Pacifique',
    subtitle: 'Perspective traversante dès l’ouverture de la porte d’entrée',
    category: 'exterieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/chambre-principale-jour.jpg',
    alt: 'Chambre principale lumineuse ouverte des deux côtés sur le jardin et la piscine',
    title: 'Suite principale — Lumière du jour',
    subtitle: 'Baies vitrées traversantes, tête de lit en teck et suspensions naturelles',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/chambre-principale-soir.jpg',
    alt: 'Chambre principale le soir avec éclairage chaleureux et banquette en rotin',
    title: 'Suite principale — Ambiance du soir',
    subtitle: 'Lumières chaudes, plafond en bois sombre et vue sur la canopée nocturne',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/detail-chambre-chevet.jpg',
    alt: 'Détail de la chambre avec table de chevet suspendue en teck et vase tropical',
    title: 'Matières naturelles & teck',
    subtitle: 'Chevet flottant, lampe artisanale et bois précieux',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/detail-chambre-banquette.jpg',
    alt: 'Coin lecture avec banquette en cannage et teck, masque sculpté et palmes séchées',
    title: 'Coin lecture & cannage',
    subtitle: 'Banquette en bois et rotin, artisanat local et textures organiques',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/detail-decoration-heliconia.jpg',
    alt: 'Vase en terre cuite gravé garni d’héliconias et de fleurs tropicales rouges',
    title: 'Flore & artisanat du Costa Rica',
    subtitle: 'Céramique gravée et bouquets d’héliconias cueillis sur le domaine',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/vue-aerienne-domaine-soir.jpg',
    alt: 'Vue aérienne du domaine de Casa Ventana au crépuscule au cœur de la jungle',
    title: 'Le domaine vu du ciel',
    subtitle: 'Architecture intégrée dans la forêt tropicale de Matapalo',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-generale-domaine-crepuscule.jpg',
    alt: 'Vue panoramique du domaine et de ses installations solaires en contrebas de la villa',
    title: 'Propriété & autonomie solaire',
    subtitle: 'Jardin en restanques et panneaux solaires intégrés au terrain',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-aerienne-foret-villa.jpg',
    alt: 'Vue aérienne des collines brumeuses de Puntarenas surplombant Casa Ventana',
    title: 'Dans la canopée de Puntarenas',
    subtitle: 'Brume matinale sur les reliefs boisés entourant la propriété',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-aerienne-cote-pacifique.jpg',
    alt: 'Vue aérienne de la côte Pacifique et de la forêt tropicale à Matapalo',
    title: 'Littoral de Playa Matapalo',
    subtitle: 'Là où la forêt primaire rejoint l’océan Pacifique',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/casita-exterieur-jour.jpg',
    alt: 'Pavillon invité sur deux niveaux avec escalier extérieur en bois et balcon face à la forêt',
    title: 'La Casita à deux niveaux',
    subtitle: 'Pavillon indépendant avec terrasse et balcon en bois',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/suite-etage-vue-ocean.jpg',
    alt: 'Suite de l’étage ouverte sur un balcon en bois avec fauteuils à bascule et vue mer',
    title: 'Suite de l’étage — Vue océan',
    subtitle: 'Charpente cathédrale, suspension en rotin et balcon face au Pacifique',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/suite-etage-jour.jpg',
    alt: 'Chambre de la casita avec lit king-size, canapé terracotta et miroir en teck',
    title: 'Suite de l’étage — Côté salon',
    subtitle: 'Volume sous charpente sombre et touches terracotta',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/suite-etage-soir-balcon.jpg',
    alt: 'Suite de l’étage à l’heure bleue ouverte sur le balcon avec fauteuil à bascule',
    title: 'Suite de l’étage — Heure bleue',
    subtitle: 'Éclairage tamisé et brise du soir depuis le balcon privé',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/salle-de-bain-teck-pierre.jpg',
    alt: 'Salle de bain en pierre naturelle et meuble vasque suspendu en teck avec douche vitrée',
    title: 'Salle de bain en teck & pierre',
    subtitle: 'Grande douche à l’italienne et menuiserie sur mesure',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/salle-de-bain-rangements-teck.jpg',
    alt: 'Espace dressing et rangements en bois massif avec coin café et fenêtre sur la jungle',
    title: 'Dressing & coin café en teck',
    subtitle: 'Rangements artisanaux et vue directe sur la végétation',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/salle-de-bain-douche-canopee.jpg',
    alt: 'Douche vitrée en pierre hexagonale ouvrant sur la cime des arbres tropicaux',
    title: 'Douche ouverte sur la canopée',
    subtitle: 'Pierre hexagonale grise et fenêtre panoramique sur la forêt',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/cuisine-ouverte-suspensions.jpg',
    alt: 'Cuisine ouverte équipée avec îlot central, piano de cuisson inox et suspensions tressées',
    title: 'La grande cuisine ouverte',
    subtitle: 'Piano de cuisson professionnel, îlot blanc et suspensions artisanales',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/cuisine-ilot-tabourets.jpg',
    alt: 'Détail de l’îlot de cuisine en quartz et bois avec quatre tabourets tressés',
    title: 'Îlot central & tabourets tressés',
    subtitle: 'Ouverture en accordéon sur le jardin et le rancho',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/salon-sejour-guitare.jpg',
    alt: 'Salon lumineux avec fauteuils en cannage, tables basses en teck et guitare acoustique',
    title: 'Le salon face à la nature',
    subtitle: 'Fauteuils en cannage, bois brut et baies vitrées toute hauteur',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/salon-fauteuil-cannage.jpg',
    alt: 'Coin lecture du séjour avec fauteuil en rotin, miroir en teck et bouquet tropical',
    title: 'Détails du grand séjour',
    subtitle: 'Miroir en teck, céramique locale et perspective sur le patio',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/vue-aerienne-facade-jour.jpg',
    alt: 'Vue aérienne frontale de Casa Ventana en plein jour avec piscine, rancho et casita',
    title: 'Architecture vue du ciel',
    subtitle: 'Symétrie de la villa principale, du rancho et de la piscine',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-aerienne-domaine-jour.jpg',
    alt: 'Vue aérienne de trois quarts du domaine de Casa Ventana entouré par la forêt tropicale',
    title: 'Le domaine en plein soleil',
    subtitle: 'Espaces extérieurs, bassin à débordement et jardins arborés',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-aerienne-jungle-ocean.jpg',
    alt: 'Vue aérienne haute altitude montrant Casa Ventana entre jungle dense et océan Pacifique',
    title: 'Entre jungle et Pacifique',
    subtitle: 'Situation privilégiée à quelques minutes de Playa Matapalo',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/vue-aerienne-zenith-villa.jpg',
    alt: 'Vue aérienne zénithale des toitures, de la palapa d’entrée, de la piscine et des panneaux solaires',
    title: 'Plan zénithal du domaine',
    subtitle: 'Toitures, allée privée et installation solaire autonome',
    category: 'domaine',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/piscine-horizon-pacifique.jpg',
    alt: 'Piscine à débordement turquoise entourée de palmiers face à l’océan Pacifique',
    title: 'Piscine face au Pacifique',
    subtitle: 'Bassin à débordement, transats en bois et horizon marin',
    category: 'exterieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/veranda-fauteuils-teck.jpg',
    alt: 'Véranda couverte avec fauteuils Adirondack en teck et baies vitrées ouvertes',
    title: 'La véranda en teck',
    subtitle: 'Fauteuils face à la mer à l’abri du soleil tropical',
    category: 'exterieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/salon-perspective-ocean.jpg',
    alt: 'Perspective symétrique du grand salon ouvert sur la terrasse et l’océan Pacifique',
    title: 'Ouverture sur l’océan',
    subtitle: 'Colonnes en bois massif, guitare et brise transversale',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/grand-salon-canape-lin.jpg',
    alt: 'Grand salon lumineux avec canapé en lin blanc, tables en teck et salle à manger',
    title: 'Le grand salon en lin & teck',
    subtitle: 'Espace de vie traversant baigné de lumière naturelle',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/piece-de-vie-axe-central.jpg',
    alt: 'Vue depuis l’îlot central vers la salle à manger en bois massif et le salon',
    title: 'L’espace de vie traversant',
    subtitle: 'Cuisine, grande table en teck et salon sous charpente haute',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/salle-a-manger-cuisine-ocean.jpg',
    alt: 'Salle à manger en bois massif et cuisine ouverte sur le rancho et la mer',
    title: 'Table d’hôtes & cuisine ouverte',
    subtitle: 'Baies en accordéon ouvertes sur le rancho et le Pacifique',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/piece-de-vie-charpente.jpg',
    alt: 'Vue verticale du salon, de la salle à manger et de la cuisine sous plafond en bois',
    title: 'Volumes & charpente tropicale',
    subtitle: 'Suspensions tressées et circulation fluide entre dedans et dehors',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/salle-a-manger-detail-teck.jpg',
    alt: 'Détail de la table et des chaises en teck massif avec fauteuils en cannage',
    title: 'Menuiserie en teck massif',
    subtitle: 'Lignes épurées et assises en cannage naturel',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/cuisine-table-ananas.jpg',
    alt: 'Table dressée avec ananas frais devant la cuisine et ses trois suspensions tressées',
    title: 'Saveurs tropicales à table',
    subtitle: 'Fruits du marché et cuisine équipée en plein cœur de la villa',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/suite-principale-vue-mer-terrasse.jpg',
    alt: 'Suite ouverte sur la terrasse privée, la piscine et l’océan Pacifique',
    title: 'Réveil face au Pacifique',
    subtitle: 'Baies vitrées panoramiques ouvrant sur la terrasse et la mer',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/chambre-vue-mer-douche-exterieure.jpg',
    alt: 'Chambre vue mer avec literie blanche, coussins bleus et accès à la douche minérale',
    title: 'Suite Océan & salle d’eau',
    subtitle: 'Ouverture sur le jardin tropical et la douche en pierre',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/chambre-vue-mer-symetrie.jpg',
    alt: 'Chambre avec tête de lit en teck, paniers tressés muraux et suspensions en osier',
    title: 'Suite Océan — Symétrie & lin',
    subtitle: 'Artisanat tressé, teck chaleureux et lumière douce',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/chambre-bibliotheque-perspective.jpg',
    alt: 'Coin bibliothèque en teck avec fauteuil en cannage ouvrant sur la pièce de vie',
    title: 'Coin lecture & bibliothèque',
    subtitle: 'Étagères en bois massif et perspective sur la cuisine',
    category: 'interieurs',
    orientation: 'portrait',
  },
  {
    src: '/images/gallery/salle-de-bain-double-vasque-vue.jpg',
    alt: 'Double vasque face à une large baie vitrée donnant sur les palmiers et l’océan',
    title: 'Double vasque vue mer',
    subtitle: 'Lumière naturelle et vue sur la cime des palmiers',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/salle-de-bain-douche-exterieure-pierre.jpg',
    alt: 'Salle de bain ouvrant sur une douche extérieure en pierre sombre à ciel ouvert',
    title: 'Douche minérale à ciel ouvert',
    subtitle: 'Mur de pierre sombre, banc en teck et végétation tropicale',
    category: 'interieurs',
    orientation: 'landscape',
  },
  {
    src: '/images/gallery/piscine-terrasse-foret.jpg',
    alt: 'Piscine turquoise vue depuis l’escalier de la terrasse avec transats, rancho et forêt tropicale',
    title: 'Terrasse, piscine & lisière de forêt',
    subtitle: 'Descente vers le bassin à débordement bordé par la canopée',
    category: 'exterieurs',
    orientation: 'landscape',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = GALLERY_SHOWCASE_PHOTOS;
