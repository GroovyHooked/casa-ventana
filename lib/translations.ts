export type Locale = "fr" | "en";

export type ConciergeOptionId = "chef" | "yoga" | "transfer" | "groceries";

export interface Translations {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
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
      access: string;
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
    guideLink: string;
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
  accessSection: {
    eyebrow: string;
    title: string;
    description: string;
    cards: {
      id: "plane" | "car" | "supplies";
      label: string;
      title: string;
      meta: string;
      description: string;
    }[];
    note: string;
    cta: string;
    guideLink: string;
    bookingSubject: string;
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
  faqSection: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    bookingSubject: string;
  };
  legalPages: {
    backToVilla: string;
    homeBreadcrumb: string;
    privacyMetaTitle: string;
    privacyMetaDescription: string;
    termsMetaTitle: string;
    termsMetaDescription: string;
    lastUpdated: string;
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
    accessLink: string;
    osaGuideLink: string;
    accessGuideLink: string;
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
    depositLabel: string;
    balanceLabel: string;
    balanceImmediateNote: string;
    noImmediateChargeNote: string;
    cancellationShortNote: string;
    paymentPreferenceLabel: string;
    paymentMethods: {
      stripe: { label: string; hint: string };
      wise: { label: string; hint: string };
    };
    fullName: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    guestsLabel: string;
    guestOptions: { value: "1" | "2" | "3" | "4" | "5" | "6"; label: string }[];
    notesLabel: string;
    notesPlaceholder: string;
    servicesLabel: string;
    conciergeOptions: { id: ConciergeOptionId; label: string }[];
    errors: {
      missingDates: string;
      invalidDates: string;
      minStayHigh: string;
      minStayGreen: string;
      overlapUnavailable: string;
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
      depositLabel: string;
      balanceLabel: string;
      paymentMethodLabel: string;
      nextStepNote: string;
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
    termsSections: { title: string; body: string }[];
    acknowledge: string;
  };
  villaImage: {
    defaultZoomLabel: string;
  };
  availability: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionSubtitle: string;
    prevMonthAria: string;
    nextMonthAria: string;
    selectArrivalHint: string;
    selectDepartureHint: string;
    clearDates: string;
    legendAvailable: string;
    legendUnavailable: string;
    legendSelected: string;
    syncNotice: string;
    loadingNotice: string;
    fallbackNotice: string;
    minStayHighHint: string;
    minStayGreenHint: string;
    minStayHighError: string;
    minStayGreenError: string;
    overlapError: string;
    checkoutOnlyLabel: string;
    requestSelectedDatesCta: string;
    chooseDatesCta: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fr: {
    meta: {
      title: "Finca Ventanas | Villa privée Péninsule d’Osa, Costa Rica",
      description:
        "Louez une villa privée 3 chambres avec piscine à débordement à Cabo Matapalo, péninsule d’Osa (Costa Rica). 6 voyageurs, à 30 min du parc de Corcovado.",
      ogImageAlt:
        "Finca Ventanas au crépuscule avec sa piscine à débordement à Cabo Matapalo, péninsule d’Osa, Costa Rica",
    },
    navbar: {
      announcement:
        "Péninsule d’Osa · Costa Rica. Une villa privée perchée entre forêt tropicale et océan Pacifique.",
      navAriaLabel: "Navigation principale",
      links: {
        villa: "La Villa",
        rooms: "Chambres",
        spaces: "Espaces",
        retreat: "Nature & Climat",
        lifestyle: "Art de vivre",
        access: "S’y rendre",
        rates: "Tarifs & Localisation",
      },
      cta: "Vérifier la disponibilité",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      languageLabel: "Langue",
    },
    hero: {
      locationTag: "Villa privée · Cabo Matapalo, Péninsule d’Osa, Costa Rica",
      title: "La jungle est votre jardin.",
      subtitle:
        "Le Pacifique pour horizon, la forêt tropicale dès le pas de la porte. Bienvenue à la Finca Ventanas.",
      ctaPrimary: "Vérifier la disponibilité",
      ctaSecondary: "Découvrir la villa",
      imageAlt:
        "Finca Ventanas au crépuscule à Cabo Matapalo avec sa façade illuminée, son rancho, son jardin tropical, sa piscine et la forêt de la péninsule d’Osa",
      imageZoomLabel: "Agrandir la vue de Finca Ventanas",
    },
    villaSection: {
      eyebrow: "La Villa · Cabo Matapalo, Péninsule d’Osa",
      title: "Perchée au-dessus du Pacifique, au cœur du vivant.",
      description:
        "À 335 mètres d’altitude à Cabo Matapalo, Finca Ventanas surplombe l’océan Pacifique et l’un des écosystèmes les plus riches en biodiversité de la planète. Une brise océanique constante traverse la maison du matin au soir. Ici, les sons de la forêt remplacent le bruit du quotidien, et toucans, singes et perroquets se donnent rendez-vous devant la terrasse.",
      highlights: [
        "335 m d’altitude · Brise constante",
        "Plages de surf à 10 min",
        "Corcovado à 30 min",
      ],
      cta: "Explorer Finca Ventanas",
      imageAlt:
        "Vue aérienne de Finca Ventanas nichée entre la jungle dense de la péninsule d’Osa et l’océan Pacifique à Cabo Matapalo, Costa Rica",
      imageZoomLabel: "Agrandir la vue aérienne de Finca Ventanas",
    },
    roomsSection: {
      eyebrow: "1 Master Suite dans la villa · 2 Suites Privées dans la casita",
      title:
        "Une master suite dans la villa, deux suites privées indépendantes.",
      description:
        "La master bedroom occupe la maison principale et s’ouvre directement sur l’espace à vivre (salon, salle à manger et cuisine) ainsi que sur la piscine. Juste à côté, la casita sur deux niveaux abrite deux chambres superposées, idéales pour partager la villa tout en préservant l’intimité de chacun.",
      cta: "Réserver votre séjour",
      tablistAriaLabel: "Explorer les chambres",
      allSuitesTab: "Toutes les suites",
      checkDates: "Vérifier les dates",
      details: "Détails",
      viewAllRooms: "Voir les 3 chambres",
      zoomPrefix: "Agrandir",
    },
    spacesSection: {
      eyebrow: "Espaces communs",
      title: "Grands ouverts sur la nature.",
      description:
        "Salon, cuisine et piscine s’ouvrent sur la canopée et l’océan. Portées par la brise du large, les journées s’écoulent sans jamais avoir chaud, au rythme de la forêt toute proche.",
      cta: "Vérifier la disponibilité",
      zoomPrefix: "Agrandir",
      terraceCard: {
        eyebrow: "03 · Autonomie & Sérénité",
        title: "Solaire & Eau pure",
        description:
          "Perchée à 335 m d’altitude, la villa vit au rythme de la nature grâce à ses panneaux solaires, son puits d’eau pure, sa piscine sans chlore traitée au peroxyde d’hydrogène, son potager de saison et les œufs frais du poulailler.",
        viewLabel: "Énergie solaire",
        breezeLabel: "Eau de puits",
        cta: "Vérifier la disponibilité",
        bookingSubject: "Demande d’informations : Séjour à Finca Ventanas",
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
      title: "La forêt tropicale commence à votre porte.",
      description:
        "Les sentiers de randonnée partent juste devant la maison : on y croise les quatre espèces de singes de la péninsule d’Osa, des oiseaux aux couleurs éclatantes et une faune fascinante. D’août à octobre, les baleines à bosse longent la côte pacifique. Pendant ce temps, la maison vit en autonomie grâce à ses panneaux solaires et à son puits d’eau pure.",
      cta: "Planifier votre retraite",
      guideLink: "Guide Péninsule d’Osa & Corcovado",
      bookingSubject: "Planification de retraite bien-être",
    },
    lifestyleSection: {
      eyebrow: "Art de vivre & Alentours",
      title: "Liberté à la villa, bonnes tables autour.",
      description:
        "Café ou thé à votre rythme, œufs frais du poulailler et cueillettes du jardin selon la saison pour cuisiner face à la jungle, ou table réservée dans l’un des lodges voisins, sans avoir à reprendre la route de Puerto Jiménez.",
      highlights: [
        "Œufs frais & jardin selon la saison",
        "Lodges voisins sur réservation",
        "Courses livrées sur demande",
      ],
      cta: "Réserver votre séjour",
      bookingSubject: "Séjour avec service de chef privé",
      imageAlt:
        "Table en teck dressée avec fruits tropicaux devant la cuisine ouverte de Finca Ventanas",
      imageZoomLabel: "Agrandir la table et la cuisine ouverte",
      cardTitle: "Au fil du jour",
    },
    accessSection: {
      eyebrow: "S’y rendre",
      title: "Le voyage fait partie de l’aventure.",
      description:
        "Isolée au cœur de la forêt tropicale, la Finca Ventanas se mérite, c’est tout son charme. Voici comment rejoindre la péninsule d’Osa en toute sérénité.",
      cards: [
        {
          id: "plane",
          label: "Par avion · Recommandé",
          title: "San José → Puerto Jiménez",
          meta: "Moins de 45 min de vol",
          description:
            "Le plus simple et le plus rapide : un vol intérieur depuis l’aéroport international de San José (SJO), avec de superbes vues en chemin. À l’arrivée, une voiture de location peut vous attendre directement sur la piste, ou un taxi vous conduit jusqu’à la propriété.",
        },
        {
          id: "car",
          label: "Par la route",
          title: "Panaméricaine & côte Pacifique Sud",
          meta: "6 à 7 h depuis San José",
          description:
            "Rejoignez Puerto Jiménez par l’autoroute panaméricaine et la côte Pacifique Sud, puis suivez la route 245 en direction de Carate : l’entrée de la propriété se trouve à environ 40 minutes. Un 4x4 est recommandé, surtout en saison des pluies.",
        },
        {
          id: "supplies",
          label: "Sur place",
          title: "Courses & repas",
          meta: "Supermarché BM · Puerto Jiménez",
          description:
            "La maison est isolée : pensez à faire vos courses au supermarché BM de Puerto Jiménez, très bien achalandé. Sur place, le poulailler offre des œufs frais chaque matin et le jardin donne fruits, légumes et herbes selon la saison. Sur demande et moyennant supplément, nous organisons aussi vos courses et leur livraison à la propriété.",
        },
      ],
      note: "Réservez votre transport à l’avance, surtout en haute saison, et contactez-nous avant votre arrivée : notre gardien vous transmettra l’itinéraire et les dernières nouvelles sur l’état des routes.",
      cta: "Organiser mon arrivée",
      guideLink: "Lire le guide d’accès complet",
      bookingSubject: "Organisation de l’arrivée : transport & courses",
    },
    ratesSection: {
      eyebrow: "Location privative entière",
      title: "La maison entière, rien que pour vous.",
      description:
        "Pendant votre séjour, Finca Ventanas est entièrement à vous : 1 master suite dans la villa principale et 2 suites privées indépendantes dans la casita attenante (grande salle de bain, douche à l’italienne, frigidaire, café et thé). Votre refuge privé, en toute intimité, au cœur de la péninsule d’Osa.",
      cta: "Vérifier la disponibilité",
      perNight: "/ nuit",
      locationCard: {
        eyebrow: "Cabo Matapalo · Péninsule d’Osa",
        title: "Atouts & Alentours",
        bullets: [
          "Plages de surf à 10 min",
          "Parc national de Corcovado à 30 min",
          "Baleines à bosse d’août à octobre",
        ],
      },
    },
    faqSection: {
      eyebrow: "Questions fréquentes",
      title: "Préparer votre séjour à Cabo Matapalo.",
      description:
        "Accès depuis San José, véhicule 4x4, saisons, faune sauvage et prestations incluses : tout ce qu’il faut savoir avant de réserver votre villa sur la péninsule d’Osa.",
      cta: "Poser une question",
      bookingSubject: "Question sur un séjour à Finca Ventanas",
    },
    legalPages: {
      backToVilla: "Retour à Finca Ventanas",
      homeBreadcrumb: "Accueil",
      privacyMetaTitle: "Politique de confidentialité | Finca Ventanas",
      privacyMetaDescription:
        "Politique de confidentialité et traitement des données personnelles des demandes de réservation de Finca Ventanas à Cabo Matapalo, Costa Rica.",
      termsMetaTitle: "Conditions générales de location | Finca Ventanas",
      termsMetaDescription:
        "Conditions générales de location de Finca Ventanas : acompte de 50 %, solde 30 jours avant l’arrivée, paiement Stripe ou virement Wise (USD/EUR) et remboursement intégral jusqu’à 30 jours.",
      lastUpdated: "Dernière mise à jour : 2026",
    },
    footer: {
      tagline:
        "La jungle pour jardin, le Pacifique pour horizon. Une villa privée à Cabo Matapalo, sur la péninsule d’Osa.",
      addressLine1: "Cabo Matapalo, route 245 vers Carate",
      addressLine2: "Péninsule d’Osa, Puntarenas, Costa Rica",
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
      accessLink: "S’y rendre",
      osaGuideLink: "Guide Osa & Corcovado",
      accessGuideLink: "Guide d’accès (SJO → PJM)",
      availabilityButton: "Disponibilités",
      copyright: "© 2026 Finca Ventanas. Tous droits réservés.",
      privacy: "Politique de confidentialité",
      terms: "Conditions générales",
    },
    bookingModal: {
      eyebrow: "Cabo Matapalo · Péninsule d’Osa",
      title: "Réserver votre séjour",
      closeAriaLabel: "Fermer la fenêtre de réservation",
      arrival: "Arrivée",
      departure: "Départ",
      nightSingular: "nuit",
      nightPlural: "nuits",
      estimatePrefix: "Total estimé :",
      highSeason: "Haute Saison",
      greenSeason: "Saison Verte",
      depositLabel: "Acompte (50 %) après validation",
      balanceLabel: "Solde (50 %) 30 j avant l’arrivée",
      balanceImmediateNote:
        "Séjour à moins de 30 jours : règlement intégral à la confirmation.",
      noImmediateChargeNote:
        "Aucun débit immédiat — lien de paiement sécurisé envoyé après validation des dates.",
      cancellationShortNote:
        "Remboursement intégral jusqu’à 30 jours avant l’arrivée.",
      paymentPreferenceLabel: "Moyen de paiement souhaité",
      paymentMethods: {
        stripe: {
          label: "Stripe (Carte, Apple Pay, ACH)",
          hint: "Paiement en ligne sécurisé en USD",
        },
        wise: {
          label: "Virement Wise (USD / IBAN EUR)",
          hint: "Sans frais de carte bancaire",
        },
      },
      fullName: "Nom complet",
      namePlaceholder: "Camille Laurent",
      email: "Email",
      emailPlaceholder: "vous@domaine.fr",
      guestsLabel: "Voyageurs (max. 6)",
      guestOptions: [
        { value: "1", label: "1 voyageur" },
        { value: "2", label: "2 voyageurs" },
        { value: "3", label: "3 voyageurs" },
        { value: "4", label: "4 voyageurs" },
        { value: "5", label: "5 voyageurs" },
        { value: "6", label: "6 voyageurs" },
      ],
      notesLabel: "Précisions",
      notesPlaceholder: "Ex. séjour en famille, questions...",
      servicesLabel: "Services sur demande",
      conciergeOptions: [
        { id: "chef", label: "Chef privé à domicile" },
        { id: "yoga", label: "Yoga & soins sur la terrasse" },
        { id: "transfer", label: "Taxi depuis l’aérodrome de Puerto Jiménez" },
        { id: "groceries", label: "Courses livrées à la villa" },
      ],
      errors: {
        missingDates: "Veuillez sélectionner vos dates d’arrivée et de départ.",
        invalidDates:
          "La date de départ doit être postérieure à la date d’arrivée.",
        minStayHigh:
          "Le séjour minimum en Haute Saison (décembre à avril) est de 3 nuits.",
        minStayGreen:
          "Le séjour minimum en Saison Verte (mai à novembre) est de 3 nuits.",
        overlapUnavailable:
          "Cette plage inclut des nuits déjà réservées sur Airbnb.",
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
        estimateLabel: "Total estimé",
        depositLabel: "Acompte à la confirmation (50 %)",
        balanceLabel: "Solde 30 j avant l’arrivée (50 %)",
        paymentMethodLabel: "Paiement souhaité",
        nextStepNote:
          "Dès validation des dates, vous recevrez par email votre lien de paiement sécurisé (Stripe ou virement Wise USD/EUR).",
        close: "Fermer",
      },
    },
    lightboxModal: {
      closeAriaLabel: "Fermer la galerie",
      prevAriaLabel: "Photographie précédente",
      nextAriaLabel: "Photographie suivante",
    },
    legalModal: {
      eyebrow: "Finca Ventanas · Cabo Matapalo",
      privacyTitle: "Politique de confidentialité",
      termsTitle: "Conditions générales",
      closeAriaLabel: "Fermer",
      privacyParagraphs: [
        "Les informations saisies dans le formulaire de disponibilité et lors du règlement (nom, adresse email, dates souhaitées et préférences de séjour) sont utilisées exclusivement par Finca Ventanas pour préparer votre séjour à Matapalo. Les paiements en ligne sont traités directement et de manière sécurisée par Stripe ou Wise : aucune donnée bancaire n’est conservée sur notre site.",
        "Aucune donnée personnelle n’est cédée à des tiers à des fins commerciales. Vous pouvez demander la suppression de vos échanges à tout moment en écrivant à",
      ],
      termsSections: [
        {
          title: "Location privative & séjour minimum",
          body: "Finca Ventanas est louée exclusivement dans son intégralité pour un maximum de 6 voyageurs (1 master suite dans la villa principale et 2 suites indépendantes dans la casita attenante). Le séjour minimum est de 3 nuits toute l’année.",
        },
        {
          title: "Prestations incluses",
          body: "Les tarifs incluent le ménage quotidien, le linge de maison en lin biologique, l’entretien de la piscine à débordement (traitée écologiquement au peroxyde d’hydrogène, sans chlore) et l’accompagnement de notre conciergerie locale à Puntarenas.",
        },
        {
          title: "Réservation, acompte (50 %) & solde (J-30)",
          body: "Aucun débit n’est effectué lors de l’envoi d’une demande de disponibilité. Une fois les dates confirmées par notre conciergerie, un acompte de 50 % du montant total du séjour est demandé pour bloquer définitivement la réservation. Le solde des 50 % restants est exigible au plus tard 30 jours avant la date d’arrivée (ou en totalité à la confirmation pour toute réservation effectuée à moins de 30 jours de l’arrivée). Les règlements s’effectuent en ligne via Stripe (carte bancaire, Apple Pay, Google Pay ou compte bancaire américain ACH en USD) ou par virement bancaire Wise (coordonnées USD ACH/Wire ou IBAN EUR SEPA).",
        },
        {
          title: "Politique d’annulation",
          body: "Toute annulation notifiée jusqu’à 30 jours avant la date d’arrivée bénéficie d’un remboursement intégral (100 %) des sommes déjà versées. Pour toute annulation intervenant à moins de 30 jours de la date d’arrivée, les sommes versées ne sont plus remboursables. Nous recommandons à nos voyageurs de souscrire une assurance voyage couvrant les imprévus.",
        },
      ],
      acknowledge: "Compris",
    },
    villaImage: {
      defaultZoomLabel: "Agrandir la photographie",
    },
    availability: {
      sectionEyebrow: "Calendrier en direct",
      sectionTitle: "Disponibilités de la villa",
      sectionSubtitle:
        "Sélectionnez vos dates d’arrivée et de départ pour pré-remplir votre demande (3 nuits minimum toute l’année).",
      prevMonthAria: "Mois précédent",
      nextMonthAria: "Mois suivant",
      selectArrivalHint: "Choisissez votre date d’arrivée",
      selectDepartureHint: "Choisissez votre date de départ",
      clearDates: "Effacer",
      legendAvailable: "Disponible",
      legendUnavailable: "Indisponible",
      legendSelected: "Votre séjour",
      syncNotice:
        "Disponibilités synchronisées depuis Airbnb (léger délai de mise à jour possible, confirmation finale par email).",
      loadingNotice: "Synchronisation des disponibilités…",
      fallbackNotice:
        "Le calendrier en direct est momentanément indisponible. Vous pouvez tout de même sélectionner vos dates et nous envoyer votre demande par email.",
      minStayHighHint: "Haute Saison : 3 nuits minimum",
      minStayGreenHint: "Saison Verte : 3 nuits minimum",
      minStayHighError:
        "Séjour minimum de 3 nuits en Haute Saison (décembre à avril).",
      minStayGreenError:
        "Séjour minimum de 3 nuits en Saison Verte (mai à novembre).",
      overlapError:
        "Cette période chevauche des nuits déjà réservées. Veuillez choisir d’autres dates.",
      checkoutOnlyLabel: "Départ possible",
      requestSelectedDatesCta: "Demander ces dates",
      chooseDatesCta: "Vérifier la disponibilité",
    },
  },

  en: {
    meta: {
      title: "Finca Ventanas | Private Villa in Cabo Matapalo, Costa Rica",
      description:
        "Rent a private 3-bedroom luxury jungle villa in Cabo Matapalo, Osa Peninsula. Infinity ocean-view pool, 10 min from surf beaches & 30 min from Corcovado.",
      ogImageAlt:
        "Finca Ventanas luxury private villa at dusk with infinity pool in Cabo Matapalo, Osa Peninsula, Costa Rica",
    },
    navbar: {
      announcement:
        "Osa Peninsula · Costa Rica. A private villa perched between rainforest and Pacific Ocean.",
      navAriaLabel: "Main navigation",
      links: {
        villa: "The Villa",
        rooms: "Rooms",
        spaces: "Spaces",
        retreat: "Nature & Climate",
        lifestyle: "Lifestyle",
        access: "Getting there",
        rates: "Rates & Location",
      },
      cta: "Check availability",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
    },
    hero: {
      locationTag: "Private Villa · Cabo Matapalo, Osa Peninsula, Costa Rica",
      title: "The jungle is your garden.",
      subtitle:
        "The Pacific on the horizon, the rainforest right at your door. Welcome to Finca Ventanas.",
      ctaPrimary: "Check availability",
      ctaSecondary: "Discover the villa",
      imageAlt:
        "Finca Ventanas at dusk in Cabo Matapalo with illuminated facade, palm rancho, tropical garden, pool, and Osa Peninsula rainforest",
      imageZoomLabel: "Enlarge view of Finca Ventanas",
    },
    villaSection: {
      eyebrow: "The Villa · Cabo Matapalo, Osa Peninsula",
      title: "Perched above the Pacific, in the heart of the wild.",
      description:
        "At 1,100 feet in Cabo Matapalo, Finca Ventanas overlooks the Pacific Ocean and one of the most biodiverse ecosystems on the planet. A constant ocean breeze flows through the house from morning to night. Here, the sounds of the rainforest replace the noise of everyday life, and toucans, monkeys, and parrots gather right in front of the terrace.",
      highlights: [
        "1,100 ft elevation · Constant breeze",
        "Surf beaches 10 min away",
        "Corcovado 30 min away",
      ],
      cta: "Explore Finca Ventanas",
      imageAlt:
        "Aerial view of Finca Ventanas nestled between dense Osa Peninsula rainforest and the Pacific Ocean in Cabo Matapalo, Costa Rica",
      imageZoomLabel: "Enlarge aerial view of Finca Ventanas",
    },
    roomsSection: {
      eyebrow:
        "1 Master Suite in the Main Villa · 2 Private Suites in the Casita",
      title: "One master suite in the villa, two private suites.",
      description:
        "The master bedroom sits inside the main house, opening directly onto the living room, dining area, kitchen, and pool terrace. Just steps away, a two-story casita houses two stacked bedrooms, ideal for gathering effortlessly while giving every guest complete privacy.",
      cta: "Book your stay",
      tablistAriaLabel: "Explore bedrooms",
      allSuitesTab: "All suites",
      checkDates: "Check dates",
      details: "Details",
      viewAllRooms: "View all 3 bedrooms",
      zoomPrefix: "Enlarge",
    },
    spacesSection: {
      eyebrow: "Shared Spaces",
      title: "Wide open to nature.",
      description:
        "The living room, kitchen, and pool open onto the canopy and the ocean. Carried by the sea breeze, days drift by without ever feeling hot, in rhythm with the surrounding forest.",
      cta: "Check availability",
      zoomPrefix: "Enlarge",
      terraceCard: {
        eyebrow: "03 · Autonomy & Serenity",
        title: "Solar & Pure Water",
        description:
          "Perched at 1,100 ft (335 m) elevation, the villa lives in rhythm with nature thanks to its solar panels, pure water well, chlorine-free pool treated with hydrogen peroxide, seasonal garden, and fresh eggs from the chicken coop.",
        viewLabel: "Solar power",
        breezeLabel: "Well water",
        cta: "Check availability",
        bookingSubject: "Inquiry: Stay at Finca Ventanas",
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
      title: "The rainforest begins at your door.",
      description:
        "Hiking trails start right outside the house, where you may meet all four monkey species of the Osa Peninsula, brilliantly colored birds, and fascinating wildlife. From August to October, humpback whales migrate along the Pacific coast. Meanwhile, the house runs off-grid on its own solar power and pure well water.",
      cta: "Plan your retreat",
      guideLink: "Osa Peninsula & Corcovado guide",
      bookingSubject: "Wellness retreat inquiry",
    },
    lifestyleSection: {
      eyebrow: "Lifestyle & Surroundings",
      title: "Freedom at the villa, good tables nearby.",
      description:
        "Coffee or tea at your own pace, fresh eggs from the coop and seasonal harvests from the garden to cook facing the jungle, or a table at one of the nearby lodges, with no need to drive back to Puerto Jiménez.",
      highlights: [
        "Fresh eggs & seasonal garden",
        "Nearby lodges by reservation",
        "Grocery delivery on request",
      ],
      cta: "Book your stay",
      bookingSubject: "Stay with private chef service",
      imageAlt:
        "Teak dining table set with tropical fruit in front of Finca Ventanas’s open kitchen",
      imageZoomLabel: "Enlarge dining table and open kitchen",
      cardTitle: "Through the day",
    },
    accessSection: {
      eyebrow: "Getting there",
      title: "The journey is part of the adventure.",
      description:
        "Tucked away in the rainforest, Finca Ventanas rewards those who make the trip, and that’s its charm. Here’s how to reach the Osa Peninsula with ease.",
      cards: [
        {
          id: "plane",
          label: "By air · Recommended",
          title: "San José → Puerto Jiménez",
          meta: "Under 45 minutes",
          description:
            "The easiest and fastest way: a domestic flight from San José International Airport (SJO), with stunning views along the way. On arrival, a rental car can be delivered right to the airstrip, or a taxi can take you to the property.",
        },
        {
          id: "car",
          label: "By road",
          title: "Pan-American & South Pacific coast",
          meta: "6–7 hours from San José",
          description:
            "Drive to Puerto Jiménez via the Pan-American Highway and the South Pacific coast, then follow Route 245 toward Carate: the property entrance is about 40 minutes along. A 4x4 is recommended, especially in the rainy season.",
        },
        {
          id: "supplies",
          label: "On site",
          title: "Groceries & meals",
          meta: "BM supermarket · Puerto Jiménez",
          description:
            "The house is remote, so we recommend bringing groceries from the well-stocked BM supermarket in Puerto Jiménez. On the estate, the chicken coop provides fresh eggs every morning and the garden grows seasonal fruits, vegetables, and herbs. On request and for an additional fee, we can also arrange grocery shopping and delivery to the property.",
        },
      ],
      note: "Book your transport ahead, especially in high season, and get in touch before you arrive: our caretaker will share directions and the latest road conditions.",
      cta: "Plan my arrival",
      guideLink: "Read full travel guide",
      bookingSubject: "Arrival planning: transport & groceries",
    },
    ratesSection: {
      eyebrow: "Full Private Rental",
      title: "The whole house, exclusively yours.",
      description:
        "During your stay, Finca Ventanas is entirely yours: 1 master suite in the main villa and 2 independent private suites in the adjacent casita (spacious walk-in shower bathroom, private fridge, coffee and tea). Your own private hideaway in the heart of the Osa Peninsula.",
      cta: "Check availability",
      perNight: "/ night",
      locationCard: {
        eyebrow: "Cabo Matapalo · Osa Peninsula",
        title: "Highlights & Surroundings",
        bullets: [
          "Surf beaches 10 min away",
          "Corcovado National Park 30 min away",
          "Humpback whales August–October",
        ],
      },
    },
    faqSection: {
      eyebrow: "Frequently Asked Questions",
      title: "Planning your Cabo Matapalo stay.",
      description:
        "Flights from San José, 4x4 advice, seasons, wildlife, and what is included: everything you need to know before booking your Osa Peninsula villa.",
      cta: "Ask a question",
      bookingSubject: "Question about a stay at Finca Ventanas",
    },
    legalPages: {
      backToVilla: "Back to Finca Ventanas",
      homeBreadcrumb: "Home",
      privacyMetaTitle: "Privacy Policy | Finca Ventanas",
      privacyMetaDescription:
        "Privacy Policy and personal data handling for availability and booking inquiries at Finca Ventanas in Cabo Matapalo, Osa Peninsula, Costa Rica.",
      termsMetaTitle: "Terms & Conditions | Finca Ventanas",
      termsMetaDescription:
        "Private villa rental Terms & Conditions for Finca Ventanas: 50% deposit, 50% balance due 30 days before check-in, Stripe or Wise (USD/EUR) payment, and full refund up to 30 days prior.",
      lastUpdated: "Last updated: 2026",
    },
    footer: {
      tagline:
        "The jungle is your garden, the Pacific your horizon. A private villa in Cabo Matapalo on the Osa Peninsula.",
      addressLine1: "Cabo Matapalo, Route 245 toward Carate",
      addressLine2: "Osa Peninsula, Puntarenas, Costa Rica",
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
      accessLink: "Getting there",
      osaGuideLink: "Osa & Corcovado Guide",
      accessGuideLink: "Travel Guide (SJO → PJM)",
      availabilityButton: "Availability",
      copyright: "© 2026 Finca Ventanas. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
    },
    bookingModal: {
      eyebrow: "Cabo Matapalo · Osa Peninsula",
      title: "Book your stay",
      closeAriaLabel: "Close booking window",
      arrival: "Check-in",
      departure: "Check-out",
      nightSingular: "night",
      nightPlural: "nights",
      estimatePrefix: "Estimated total:",
      highSeason: "High Season",
      greenSeason: "Green Season",
      depositLabel: "50% deposit upon confirmation",
      balanceLabel: "50% balance 30 days before arrival",
      balanceImmediateNote:
        "Check-in within 30 days: full payment due upon confirmation.",
      noImmediateChargeNote:
        "No immediate charge — secure payment link sent once dates are confirmed.",
      cancellationShortNote:
        "Full refund up to 30 days before check-in.",
      paymentPreferenceLabel: "Preferred payment method",
      paymentMethods: {
        stripe: {
          label: "Stripe (Card, Apple Pay, ACH)",
          hint: "Secure online checkout in USD",
        },
        wise: {
          label: "Wise Transfer (USD / EUR IBAN)",
          hint: "No credit card fees",
        },
      },
      fullName: "Full name",
      namePlaceholder: "Claire Mitchell",
      email: "Email",
      emailPlaceholder: "you@domain.com",
      guestsLabel: "Guests (max. 6)",
      guestOptions: [
        { value: "1", label: "1 guest" },
        { value: "2", label: "2 guests" },
        { value: "3", label: "3 guests" },
        { value: "4", label: "4 guests" },
        { value: "5", label: "5 guests" },
        { value: "6", label: "6 guests" },
      ],
      notesLabel: "Notes",
      notesPlaceholder: "e.g. family stay, special requests...",
      servicesLabel: "Optional services",
      conciergeOptions: [
        { id: "chef", label: "Private in-villa chef" },
        { id: "yoga", label: "Terrace yoga & wellness" },
        { id: "transfer", label: "Taxi from Puerto Jiménez airstrip" },
        { id: "groceries", label: "Grocery delivery to the villa" },
      ],
      errors: {
        missingDates: "Please select your check-in and check-out dates.",
        invalidDates: "Check-out date must be after check-in date.",
        minStayHigh:
          "The minimum stay during High Season (December to April) is 3 nights.",
        minStayGreen:
          "The minimum stay during Green Season (May to November) is 3 nights.",
        overlapUnavailable:
          "This date range includes nights already booked on Airbnb.",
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
        depositLabel: "Deposit on confirmation (50%)",
        balanceLabel: "Balance 30 days before check-in (50%)",
        paymentMethodLabel: "Preferred payment",
        nextStepNote:
          "As soon as we confirm your dates, we will email your secure payment link (Stripe or Wise USD/EUR transfer).",
        close: "Close",
      },
    },
    lightboxModal: {
      closeAriaLabel: "Close gallery",
      prevAriaLabel: "Previous photo",
      nextAriaLabel: "Next photo",
    },
    legalModal: {
      eyebrow: "Finca Ventanas · Cabo Matapalo",
      privacyTitle: "Privacy Policy",
      termsTitle: "Terms & Conditions",
      closeAriaLabel: "Close",
      privacyParagraphs: [
        "Information entered in the availability form and during payment (name, email address, preferred dates, and stay preferences) is used exclusively by Finca Ventanas to prepare your stay in Matapalo. Online payments are processed directly and securely by Stripe or Wise; no payment card details are ever stored on our website.",
        "No personal data is shared with third parties for commercial purposes. You may request deletion of your correspondence at any time by writing to",
      ],
      termsSections: [
        {
          title: "Private Rental & Minimum Stay",
          body: "Finca Ventanas is rented exclusively in its entirety for a maximum of 6 guests (1 master suite in the main villa and 2 independent suites in the adjacent casita). The minimum stay is 3 nights year-round.",
        },
        {
          title: "Included Services",
          body: "Rates include daily housekeeping, organic linen bedding, infinity pool maintenance (ecologically treated with hydrogen peroxide, chlorine-free), and support from our local concierge team in Puntarenas.",
        },
        {
          title: "Booking, 50% Deposit & Final Balance (30 Days Prior)",
          body: "No charge is made when submitting an availability request. Once our concierge confirms your dates, a 50% deposit is required to lock in your reservation. The remaining 50% balance is due no later than 30 days before check-in (or 100% upon confirmation for stays booked within 30 days of arrival). Payments are accepted online via Stripe (credit/debit card, Apple Pay, Google Pay, or US bank ACH in USD) or by Wise bank transfer (US USD ACH/Wire details or European EUR SEPA IBAN).",
        },
        {
          title: "Cancellation Policy",
          body: "Cancellations notified up to 30 days before check-in receive a full (100%) refund of all amounts paid. For cancellations made fewer than 30 days before arrival, payments are non-refundable. We recommend that guests carry travel insurance covering unexpected changes.",
        },
      ],
      acknowledge: "Got it",
    },
    villaImage: {
      defaultZoomLabel: "Enlarge photograph",
    },
    availability: {
      sectionEyebrow: "Live Calendar",
      sectionTitle: "Villa availability",
      sectionSubtitle:
        "Select your check-in and check-out dates to pre-fill your inquiry (3-night minimum year-round).",
      prevMonthAria: "Previous month",
      nextMonthAria: "Next month",
      selectArrivalHint: "Select your check-in date",
      selectDepartureHint: "Select your check-out date",
      clearDates: "Clear",
      legendAvailable: "Available",
      legendUnavailable: "Unavailable",
      legendSelected: "Your stay",
      syncNotice:
        "Availability synced from Airbnb (a slight update delay may occur, final confirmation by email).",
      loadingNotice: "Syncing live availability…",
      fallbackNotice:
        "Live availability could not be loaded right now. You can still pick your preferred dates and send your inquiry by email.",
      minStayHighHint: "High Season: 3-night minimum",
      minStayGreenHint: "Green Season: 3-night minimum",
      minStayHighError:
        "Minimum stay is 3 nights during High Season (December to April).",
      minStayGreenError:
        "Minimum stay is 3 nights during Green Season (May to November).",
      overlapError:
        "This range overlaps with already booked nights. Please choose different dates.",
      checkoutOnlyLabel: "Check-out available",
      requestSelectedDatesCta: "Request these dates",
      chooseDatesCta: "Check availability",
    },
  },
};
