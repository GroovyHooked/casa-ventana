export type Locale = "fr" | "en";

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  navbar: {
    announcement: string;
    navAriaLabel: string;
    links: {
      villa: string;
      rooms: string;
      spaces: string;
      retreat: string;
      lifestyle: string;
      rates: string;
    };
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    locationTag: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    imageZoomLabel: string;
  };
  villaSection: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: [string, string, string];
    cta: string;
    imageAlt: string;
    imageZoomLabel: string;
  };
  roomsSection: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    tablistAriaLabel: string;
    allSuitesTab: string;
    checkDates: string;
    details: string;
    viewAllRooms: string;
    zoomPrefix: string;
    bookingSubjectPrefix: string;
  };
  spacesSection: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    zoomPrefix: string;
    terraceCard: {
      eyebrow: string;
      title: string;
      description: string;
      viewLabel: string;
      breezeLabel: string;
      cta: string;
      bookingSubject: string;
    };
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    description: string;
    tablistAriaLabel: string;
    carouselAriaLabel: string;
    thumbnailsAriaLabel: string;
    prevPhoto: string;
    nextPhoto: string;
    fullscreenPrefix: string;
  };
  retreatSection: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    bookingSubject: string;
  };
  lifestyleSection: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: [string, string, string];
    cta: string;
    bookingSubject: string;
    imageAlt: string;
    imageZoomLabel: string;
    cardTitle: string;
  };
  ratesSection: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    perNight: string;
    locationCard: {
      eyebrow: string;
      title: string;
      bullets: [string, string, string];
    };
  };
  footer: {
    tagline: string;
    addressLine1: string;
    addressLine2: string;
    villaHeading: string;
    villaLinks: {
      rooms: string;
      spaces: string;
      wellness: string;
      lifestyle: string;
    };
    contactHeading: string;
    summaryLine: string;
    discoverHeading: string;
    galleryLink: string;
    availabilityButton: string;
    copyright: string;
    privacy: string;
    terms: string;
  };
  bookingModal: {
    eyebrow: string;
    title: string;
    closeAriaLabel: string;
    arrival: string;
    departure: string;
    nightSingular: string;
    nightPlural: string;
    estimatePrefix: string;
    highSeason: string;
    greenSeason: string;
    fullName: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    guestsLabel: string;
    guestOptions: { value: "2" | "4" | "6"; label: string }[];
    notesLabel: string;
    notesPlaceholder: string;
    servicesLabel: string;
    conciergeOptions: { id: "chef" | "yoga" | "transfer"; label: string }[];
    errors: {
      missingDates: string;
      invalidDates: string;
      missingName: string;
      invalidEmail: string;
      sendFailed: string;
    };
    submit: string;
    submitting: string;
    success: {
      referencePrefix: string;
      title: string;
      messageBeforeName: string;
      messageAfterName: string;
      messageAfterEmail: string;
      stayLabel: string;
      nightsUnit: string;
      occupancyLabel: string;
      estimateLabel: string;
      close: string;
    };
  };
  lightboxModal: {
    closeAriaLabel: string;
    prevAriaLabel: string;
    nextAriaLabel: string;
  };
  legalModal: {
    eyebrow: string;
    privacyTitle: string;
    termsTitle: string;
    closeAriaLabel: string;
    privacyParagraphs: [string, string];
    termsParagraphs: [string, string];
    acknowledge: string;
  };
  villaImage: {
    defaultZoomLabel: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fr: {
    meta: {
      title: "Finca Ventanas — Villa privée à Matapalo, Puntarenas",
      description:
        "Nichée entre l'océan Pacifique et la forêt tropicale de Puntarenas, Finca Ventanas est un refuge lumineux pour 6 voyageurs avec piscine à débordement.",
    },
    navbar: {
      announcement:
        "Matapalo, Puntarenas · Villa vue océan & piscine au cœur de la forêt tropicale du Costa Rica.",
      navAriaLabel: "Navigation principale",
      links: {
        villa: "La Villa",
        rooms: "Chambres",
        spaces: "Espaces",
        retreat: "Nature & Climat",
        lifestyle: "Art de vivre",
        rates: "Tarifs & Localisation",
      },
      cta: "Vérifier la disponibilité",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      languageLabel: "Langue",
    },
    hero: {
      locationTag: "Matapalo · Puntarenas · Costa Rica",
      title: "Trouvez votre havre de paix.",
      subtitle:
        "Immergée dans la forêt tropicale de Matapalo à 5–10 minutes des premières plages, Finca Ventanas offre une vue sur l’océan, une piscine privée et une brise naturelle permanente.",
      ctaPrimary: "Vérifier la disponibilité",
      ctaSecondary: "Découvrir la villa",
      imageAlt:
        "Vue extérieure de Finca Ventanas au crépuscule avec piscine à débordement et forêt tropicale",
      imageZoomLabel: "Agrandir la vue de Finca Ventanas",
    },
    villaSection: {
      eyebrow: "La Villa · Matapalo, Puntarenas",
      title: "Immergée dans la forêt tropicale, face à l’océan.",
      description:
        "Située à Matapalo dans la province de Puntarenas, juste à côté d’un parc protégé, Finca Ventanas allie vue sur l’océan, piscine et nature intacte. Une petite brise constante traverse la maison pour ne jamais avoir chaud, tandis que depuis la terrasse vous observez toucans, singes, pizotes et perroquets.",
      highlights: [
        "Panneaux solaires autonomes",
        "Eau de puits extrêmement pure",
        "Plages à 5–10 min en voiture",
      ],
      cta: "Explorer Finca Ventanas",
      imageAlt:
        "Perspective traversante depuis l'entrée de Finca Ventanas vers l'océan Pacifique",
      imageZoomLabel: "Agrandir la vue traversante de Finca Ventanas",
    },
    roomsSection: {
      eyebrow: "1 Master Suite dans la villa · 2 Suites Invités dans la casita",
      title:
        "Une master suite dans la villa, deux suites invités indépendantes.",
      description:
        "La master bedroom occupe la maison principale et s’ouvre directement sur l’espace à vivre — salon, salle à manger et cuisine — ainsi que sur la piscine. Juste à côté, un pavillon d’invités sur deux niveaux abrite deux chambres superposées, idéales pour partager la villa tout en préservant l’intimité de chacun.",
      cta: "Réserver votre séjour",
      tablistAriaLabel: "Explorer les chambres",
      allSuitesTab: "Toutes les suites",
      checkDates: "Vérifier les dates",
      details: "Détails",
      viewAllRooms: "Voir les 3 chambres",
      zoomPrefix: "Agrandir",
      bookingSubjectPrefix: "Demande de disponibilité —",
    },
    spacesSection: {
      eyebrow: "Espaces communs",
      title: "Les espaces à partager.",
      description:
        "Des espaces ouverts sur l’océan et la forêt tropicale, rafraîchis par une petite brise permanente pour ne jamais avoir chaud, à deux pas d’un parc protégé.",
      cta: "Vérifier la disponibilité",
      zoomPrefix: "Agrandir",
      terraceCard: {
        eyebrow: "03 · Parc protégé voisin",
        title: "Terrasse & Observation",
        description:
          "Depuis la terrasse bercée par la brise, observez les toucans, singes, pizotes et perroquets qui s’épanouissent dans le parc protégé voisin.",
        viewLabel: "Vue océan & canopée",
        breezeLabel: "Brise permanente",
        cta: "Planifier une séance privée",
        bookingSubject: "Demande d’informations — Retraite & Yoga Deck",
      },
    },
    gallerySection: {
      eyebrow: "Galerie",
      title: "La villa en images.",
      description:
        "Lumière du matin sur la canopée, architecture ouverte sur le Pacifique et détails façonnés en bois précieux.",
      tablistAriaLabel: "Filtrer la galerie par thème",
      carouselAriaLabel: "Visionneuse de la galerie photo Finca Ventanas",
      thumbnailsAriaLabel: "Miniatures de la galerie",
      prevPhoto: "Photographie précédente",
      nextPhoto: "Photographie suivante",
      fullscreenPrefix: "Agrandir en plein écran :",
    },
    retreatSection: {
      eyebrow: "Nature, Climat & Autonomie",
      title: "Un climat idéal au cœur du vivant.",
      description:
        "Bordée par un parc protégé où s’épanouissent toucans, singes, pizotes et perroquets, la maison vit en totale autonomie grâce à ses panneaux solaires et son puits d’eau pure, rafraîchie par une brise permanente.",
      cta: "Planifier votre retraite",
      bookingSubject: "Planification de retraite bien-être",
    },
    lifestyleSection: {
      eyebrow: "Art de vivre & Alentours",
      title: "Liberté à la villa, lodges de haut standing autour.",
      description:
        "Préparez votre café ou votre thé en toute indépendance dans votre chambre, cuisinez face au jardin ou profitez des nombreux lodges de haut standing autour de la maison pour savourer une cuisine de qualité lorsque vous n’avez pas envie de cuisiner.",
      highlights: [
        "Lodges de haut standing voisins",
        "Cuisine de qualité",
        "Plages à 5–10 min en voiture",
      ],
      cta: "Réserver votre séjour",
      bookingSubject: "Séjour avec service de chef privé",
      imageAlt:
        "Table en teck dressée avec fruits tropicaux devant la cuisine ouverte de Finca Ventanas",
      imageZoomLabel: "Agrandir la table et la cuisine ouverte",
      cardTitle: "Au fil du jour",
    },
    ratesSection: {
      eyebrow: "Location privative entière",
      title: "La villa entière, rien que pour vous.",
      description:
        "Finca Ventanas se loue exclusivement dans son intégralité : 1 master suite dans la villa principale et 2 suites d’invités indépendantes dans la casita attenante sur deux niveaux (grande salle de bain, douche à l’italienne, frigidaire, café et thé) à Matapalo, Puntarenas.",
      cta: "Vérifier la disponibilité",
      perNight: "/ nuit",
      locationCard: {
        eyebrow: "Playa Matapalo · Costa Rica",
        title: "Atouts & Alentours",
        bullets: [
          "Premières plages à 5–10 min en voiture",
          "Lodges de haut standing à proximité",
          "Panneaux solaires & eau de puits pure",
        ],
      },
    },
    footer: {
      tagline: "Une villa privée d’exception à Matapalo, Puntarenas.",
      addressLine1: "Playa Matapalo, Canton d’Aguirre",
      addressLine2: "Puntarenas, Costa Rica",
      villaHeading: "La Villa",
      villaLinks: {
        rooms: "Chambres & Suites",
        spaces: "Espaces communs",
        wellness: "Bien-être",
        lifestyle: "Art de vivre",
      },
      contactHeading: "Contact",
      summaryLine: "3 chambres · 6 voyageurs · Piscine",
      discoverHeading: "Découvrir",
      galleryLink: "Galerie photo",
      availabilityButton: "Disponibilités",
      copyright: "© 2026 Finca Ventanas. Tous droits réservés.",
      privacy: "Politique de confidentialité",
      terms: "Conditions générales",
    },
    bookingModal: {
      eyebrow: "Matapalo · Puntarenas",
      title: "Réserver votre séjour",
      closeAriaLabel: "Fermer la fenêtre de réservation",
      arrival: "Arrivée",
      departure: "Départ",
      nightSingular: "nuit",
      nightPlural: "nuits",
      estimatePrefix: "Estimation :",
      highSeason: "Haute Saison",
      greenSeason: "Saison Verte",
      fullName: "Nom complet",
      namePlaceholder: "Camille Laurent",
      email: "Email",
      emailPlaceholder: "vous@domaine.fr",
      guestsLabel: "Voyageurs (max. 6)",
      guestOptions: [
        { value: "2", label: "2 voyageurs" },
        { value: "4", label: "4 voyageurs" },
        { value: "6", label: "6 voyageurs" },
      ],
      notesLabel: "Précision ou suite souhaitée",
      notesPlaceholder: "Ex. Suite Océan, séjour famille...",
      servicesLabel: "Services sur demande",
      conciergeOptions: [
        { id: "chef", label: "Chef privé à domicile" },
        { id: "yoga", label: "Yoga & soins sur la terrasse" },
        { id: "transfer", label: "Transfert aéroport (Quepos / SJO)" },
      ],
      errors: {
        missingDates: "Veuillez sélectionner vos dates d’arrivée et de départ.",
        invalidDates:
          "La date de départ doit être postérieure à la date d’arrivée.",
        missingName: "Veuillez indiquer votre nom complet.",
        invalidEmail: "Veuillez saisir une adresse email valide.",
        sendFailed:
          "Impossible d’envoyer votre demande pour le moment. Veuillez réessayer dans un instant.",
      },
      submit: "Envoyer la demande de disponibilité",
      submitting: "Envoi en cours…",
      success: {
        referencePrefix: "Référence",
        title: "Demande transmise",
        messageBeforeName: "Merci",
        messageAfterName:
          ". Notre conciergerie à Matapalo vous confirmera les disponibilités de Finca Ventanas à",
        messageAfterEmail: "sous 24 heures.",
        stayLabel: "Séjour",
        nightsUnit: "nuits",
        occupancyLabel: "Occupation",
        estimateLabel: "Estimation locative",
        close: "Fermer",
      },
    },
    lightboxModal: {
      closeAriaLabel: "Fermer la galerie",
      prevAriaLabel: "Photographie précédente",
      nextAriaLabel: "Photographie suivante",
    },
    legalModal: {
      eyebrow: "Finca Ventanas · Matapalo",
      privacyTitle: "Politique de confidentialité",
      termsTitle: "Conditions générales",
      closeAriaLabel: "Fermer",
      privacyParagraphs: [
        "Les informations saisies dans le formulaire de disponibilité (nom, adresse email, dates souhaitées et préférences de séjour) sont utilisées exclusivement par la conciergerie de Finca Ventanas pour préparer votre séjour à Matapalo.",
        "Aucune donnée personnelle n’est cédée à des tiers. Vous pouvez demander la suppression de vos échanges à tout moment en écrivant à",
      ],
      termsParagraphs: [
        "Finca Ventanas est louée exclusivement dans son intégralité pour un maximum de 6 voyageurs (3 chambres privatives). Le séjour minimum est de 3 nuits en Saison Verte et de 5 nuits en Haute Saison.",
        "Les tarifs incluent le ménage quotidien, le linge de maison en lin biologique, l’entretien de la piscine à débordement et l’accompagnement de notre conciergerie locale à Puntarenas.",
      ],
      acknowledge: "Compris",
    },
    villaImage: {
      defaultZoomLabel: "Agrandir la photographie",
    },
  },

  en: {
    meta: {
      title: "Finca Ventanas — Private Villa in Matapalo, Puntarenas",
      description:
        "Nestled between the Pacific Ocean and the rainforest of Puntarenas, Finca Ventanas is a sunlit sanctuary for up to 6 guests with an infinity pool.",
    },
    navbar: {
      announcement:
        "Matapalo, Puntarenas · Ocean-view villa & pool in the heart of Costa Rica’s rainforest.",
      navAriaLabel: "Main navigation",
      links: {
        villa: "The Villa",
        rooms: "Rooms",
        spaces: "Spaces",
        retreat: "Nature & Climate",
        lifestyle: "Lifestyle",
        rates: "Rates & Location",
      },
      cta: "Check availability",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
    },
    hero: {
      locationTag: "Matapalo · Puntarenas · Costa Rica",
      title: "Find your quiet place in the world.",
      subtitle:
        "Immersed in the rainforest of Matapalo just 5–10 minutes from the nearest beaches, Finca Ventanas offers ocean views, a private pool, and a constant natural breeze.",
      ctaPrimary: "Check availability",
      ctaSecondary: "Discover the villa",
      imageAlt:
        "Exterior view of Finca Ventanas at dusk with infinity pool and tropical rainforest",
      imageZoomLabel: "Enlarge view of Finca Ventanas",
    },
    villaSection: {
      eyebrow: "The Villa · Matapalo, Puntarenas",
      title: "Immersed in the rainforest, facing the ocean.",
      description:
        "Located in Matapalo in the province of Puntarenas, right next to a protected reserve, Finca Ventanas blends ocean views, a private pool, and untouched nature. A gentle constant breeze flows through the house so it never feels hot, while from the terrace you can spot toucans, monkeys, coatis, and parrots.",
      highlights: [
        "Off-grid solar panels",
        "Ultra-pure well water",
        "Beaches 5–10 min by car",
      ],
      cta: "Explore Finca Ventanas",
      imageAlt:
        "Through-view from the entrance of Finca Ventanas toward the Pacific Ocean",
      imageZoomLabel: "Enlarge through-view of Finca Ventanas",
    },
    roomsSection: {
      eyebrow:
        "1 Master Suite in the Main Villa · 2 Guest Suites in the Casita",
      title: "One master suite in the villa, two private guest suites.",
      description:
        "The master bedroom sits inside the main house, opening directly onto the living room, dining area, kitchen, and pool terrace. Just steps away, a two-story guest casita houses two stacked bedrooms—ideal for gathering effortlessly while giving every guest complete privacy.",
      cta: "Book your stay",
      tablistAriaLabel: "Explore bedrooms",
      allSuitesTab: "All suites",
      checkDates: "Check dates",
      details: "Details",
      viewAllRooms: "View all 3 bedrooms",
      zoomPrefix: "Enlarge",
      bookingSubjectPrefix: "Availability inquiry —",
    },
    spacesSection: {
      eyebrow: "Shared Spaces",
      title: "Spaces made to be shared.",
      description:
        "Open living areas facing the ocean and rainforest, cooled by a constant gentle breeze so you never feel hot, steps away from a protected reserve.",
      cta: "Check availability",
      zoomPrefix: "Enlarge",
      terraceCard: {
        eyebrow: "03 · Neighboring protected reserve",
        title: "Terrace & Wildlife",
        description:
          "From the breezy terrace, watch toucans, monkeys, coatis, and parrots thriving in the neighboring protected reserve.",
        viewLabel: "Ocean & canopy view",
        breezeLabel: "Constant breeze",
        cta: "Schedule a private session",
        bookingSubject: "Inquiry — Retreat & Yoga Deck",
      },
    },
    gallerySection: {
      eyebrow: "Gallery",
      title: "The villa in pictures.",
      description:
        "Morning light over the canopy, open architecture facing the Pacific, and handcrafted details in precious hardwoods.",
      tablistAriaLabel: "Filter gallery by theme",
      carouselAriaLabel: "Finca Ventanas photo gallery viewer",
      thumbnailsAriaLabel: "Gallery thumbnails",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
      fullscreenPrefix: "View fullscreen:",
    },
    retreatSection: {
      eyebrow: "Nature, Climate & Autonomy",
      title: "An ideal climate in the heart of nature.",
      description:
        "Bordered by a protected reserve home to toucans, monkeys, coatis, and parrots, the villa runs completely off-grid with its own solar array and pure well water, naturally cooled by a constant ocean breeze.",
      cta: "Plan your retreat",
      bookingSubject: "Wellness retreat inquiry",
    },
    lifestyleSection: {
      eyebrow: "Lifestyle & Surroundings",
      title: "Freedom at the villa, fine lodges nearby.",
      description:
        "Brew your morning coffee or tea in complete independence in your suite, cook overlooking the garden, or visit the upscale lodges surrounding the property for quality dining whenever you prefer not to cook.",
      highlights: [
        "Upscale neighboring lodges",
        "Quality local dining",
        "Beaches 5–10 min by car",
      ],
      cta: "Book your stay",
      bookingSubject: "Stay with private chef service",
      imageAlt:
        "Teak dining table set with tropical fruit in front of Finca Ventanas’s open kitchen",
      imageZoomLabel: "Enlarge dining table and open kitchen",
      cardTitle: "Through the day",
    },
    ratesSection: {
      eyebrow: "Full Private Rental",
      title: "The entire villa, exclusively yours.",
      description:
        "Finca Ventanas is rented exclusively as a whole property: 1 master suite in the main villa and 2 independent guest suites in the adjacent two-story casita (spacious walk-in shower bathroom, private fridge, coffee and tea) in Matapalo, Puntarenas.",
      cta: "Check availability",
      perNight: "/ night",
      locationCard: {
        eyebrow: "Playa Matapalo · Costa Rica",
        title: "Highlights & Surroundings",
        bullets: [
          "Nearest beaches 5–10 min by car",
          "Upscale lodges nearby",
          "Solar power & pure well water",
        ],
      },
    },
    footer: {
      tagline: "An exceptional private villa in Matapalo, Puntarenas.",
      addressLine1: "Playa Matapalo, Aguirre Canton",
      addressLine2: "Puntarenas, Costa Rica",
      villaHeading: "The Villa",
      villaLinks: {
        rooms: "Rooms & Suites",
        spaces: "Shared spaces",
        wellness: "Wellness",
        lifestyle: "Lifestyle",
      },
      contactHeading: "Contact",
      summaryLine: "3 bedrooms · 6 guests · Pool",
      discoverHeading: "Discover",
      galleryLink: "Photo gallery",
      availabilityButton: "Availability",
      copyright: "© 2026 Finca Ventanas. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
    },
    bookingModal: {
      eyebrow: "Matapalo · Puntarenas",
      title: "Book your stay",
      closeAriaLabel: "Close booking window",
      arrival: "Check-in",
      departure: "Check-out",
      nightSingular: "night",
      nightPlural: "nights",
      estimatePrefix: "Estimate:",
      highSeason: "High Season",
      greenSeason: "Green Season",
      fullName: "Full name",
      namePlaceholder: "Camille Laurent",
      email: "Email",
      emailPlaceholder: "you@domain.com",
      guestsLabel: "Guests (max. 6)",
      guestOptions: [
        { value: "2", label: "2 guests" },
        { value: "4", label: "4 guests" },
        { value: "6", label: "6 guests" },
      ],
      notesLabel: "Notes or preferred suite",
      notesPlaceholder: "e.g. Ocean Suite, family stay...",
      servicesLabel: "Optional services",
      conciergeOptions: [
        { id: "chef", label: "Private in-villa chef" },
        { id: "yoga", label: "Terrace yoga & wellness" },
        { id: "transfer", label: "Airport transfer (Quepos / SJO)" },
      ],
      errors: {
        missingDates: "Please select your check-in and check-out dates.",
        invalidDates: "Check-out date must be after check-in date.",
        missingName: "Please enter your full name.",
        invalidEmail: "Please enter a valid email address.",
        sendFailed:
          "Unable to send your request right now. Please try again in a moment.",
      },
      submit: "Send availability request",
      submitting: "Sending request…",
      success: {
        referencePrefix: "Reference",
        title: "Request received",
        messageBeforeName: "Thank you",
        messageAfterName:
          ". Our concierge in Matapalo will confirm Finca Ventanas’s availability to",
        messageAfterEmail: "within 24 hours.",
        stayLabel: "Stay",
        nightsUnit: "nights",
        occupancyLabel: "Occupancy",
        estimateLabel: "Estimated total",
        close: "Close",
      },
    },
    lightboxModal: {
      closeAriaLabel: "Close gallery",
      prevAriaLabel: "Previous photo",
      nextAriaLabel: "Next photo",
    },
    legalModal: {
      eyebrow: "Finca Ventanas · Matapalo",
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms & Conditions",
      closeAriaLabel: "Close",
      privacyParagraphs: [
        "Information entered in the availability form (name, email address, preferred dates, and stay preferences) is used exclusively by Finca Ventanas’s concierge team to prepare your stay in Matapalo.",
        "No personal data is shared with third parties. You may request deletion of your correspondence at any time by writing to",
      ],
      termsParagraphs: [
        "Finca Ventanas is rented exclusively in its entirety for a maximum of 6 guests (3 private bedrooms). The minimum stay is 3 nights in Green Season and 5 nights in High Season.",
        "Rates include daily housekeeping, organic linen bedding, infinity pool maintenance, and support from our local concierge team in Puntarenas.",
      ],
      acknowledge: "Got it",
    },
    villaImage: {
      defaultZoomLabel: "Enlarge photograph",
    },
  },
};
