'use client';

import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Wind, Trees, Sun, MapPin, Clock, Check } from 'lucide-react';
import {
  VILLA_STATS,
  WELLNESS_PILLARS,
  CULINARY_MOMENTS,
  SEASONAL_RATES,
} from '@/lib/villa-data';
import Navbar from './Navbar';
import VillaImage from './VillaImage';
import RoomsSection from './RoomsSection';
import SpacesSection from './SpacesSection';
import GallerySection from './GallerySection';
import BookingModal from './BookingModal';
import LightboxModal from './LightboxModal';
import LegalModal, { type LegalDocType } from './LegalModal';

const WELLNESS_ICONS = {
  souffle: Wind,
  faune: Trees,
  autonomie: Sun,
} as const;

export default function CasaVentanaApp() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState('');
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleOpenBooking = (presetSubject = '') => {
    setBookingPreset(presetSubject);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main className="flex-1">
          {/* Section 1 : Hero plein cadre */}
          <section className="px-4 sm:px-6 pt-4 pb-10">
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-7xl mx-auto relative rounded-[28px] overflow-hidden min-h-[540px] lg:min-h-[640px] flex items-center justify-center"
            >
              <div className="absolute inset-0">
                <VillaImage
                  src="/images/gallery/villa-crepuscule-piscine.jpg"
                  alt="Vue extérieure de Casa Ventana au crépuscule avec piscine à débordement et forêt tropicale"
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  onZoom={() => setLightboxSrc('/images/gallery/villa-crepuscule-piscine.jpg')}
                  zoomLabel="Agrandir la vue de Casa Ventana"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/30 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 text-center px-6 py-16 max-w-3xl mx-auto flex flex-col items-center gap-6">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-white/90">
                  Matapalo · Puntarenas · Costa Rica
                </span>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[80px] lg:leading-[82px] tracking-[-1.5px] text-white text-balance">
                  Trouvez votre lieu de calme au monde.
                </h1>

                <p className="text-base sm:text-lg leading-[26px] text-white/90 max-w-xl text-pretty">
                  Immergée dans la forêt tropicale de Matapalo à 5–10 minutes des premières plages, Casa Ventana offre une vue sur l’océan, une piscine privée et une brise naturelle permanente.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-6 py-3 text-sm font-medium shadow-sm transition-colors duration-150 hover:bg-[#F2F1ED] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    Vérifier la disponibilité
                  </button>

                  <a
                    href="#villa"
                    className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/15 backdrop-blur-sm text-white px-6 py-3 text-sm font-medium transition-colors duration-150 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    Découvrir la villa
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Full-width 4-Column Villa Summary Strip */}
            <div className="max-w-7xl mx-auto mt-8 pt-6 pb-6 border-b border-[#D9D7D0] grid grid-cols-2 lg:grid-cols-4 gap-6">
              {VILLA_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#555553]">
                    {stat.label}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl text-[#141414] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#807664]">{stat.detail}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2 : La Villa */}
          <section id="villa" className="py-16 lg:py-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-[28px] overflow-hidden aspect-[4/5] bg-[#EFEEEA] relative">
                  <VillaImage
                    src="/images/gallery/entree-vue-traversante-ocean.jpg"
                    alt="Perspective traversante depuis l'entrée de Casa Ventana vers l'océan Pacifique"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onZoom={() => setLightboxSrc('/images/gallery/entree-vue-traversante-ocean.jpg')}
                    zoomLabel="Agrandir la vue traversante de Casa Ventana"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col items-start gap-6">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
                  La Villa · Matapalo, Puntarenas
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
                  Immergée dans la forêt tropicale, face à l’océan.
                </h2>

                <p className="text-base leading-[26px] text-[#555553] max-w-prose text-pretty">
                  Située à Matapalo dans la province de Puntarenas, juste à côté d’un parc protégé, Casa Ventana allie vue sur l’océan, piscine et nature intacte. Une petite brise constante traverse la maison pour ne jamais avoir chaud, tandis que depuis la terrasse vous observez toucans, singes, pizotes et perroquets.
                </p>

                <div className="w-full pt-4 border-t border-[#D9D7D0] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#555553] tabular-nums">
                  <span>Panneaux solaires autonomes</span>
                  <span aria-hidden="true">·</span>
                  <span>Eau de puits extrêmement pure</span>
                  <span aria-hidden="true">·</span>
                  <span>Plages à 5–10 min en voiture</span>
                </div>

                <a
                  href="#chambres"
                  className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap"
                >
                  Explorer Casa Ventana
                </a>
              </div>
            </div>
          </section>

          {/* Section 3 : Chambres & Refuges */}
          <RoomsSection
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={(src) => setLightboxSrc(src)}
          />

          {/* Section 4 : Espaces Communs */}
          <SpacesSection
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={(src) => setLightboxSrc(src)}
          />

          {/* Section 4b : Galerie photo */}
          <GallerySection onOpenLightbox={(src) => setLightboxSrc(src)} />

          {/* Section 5 : Bien-être & Retraite */}
          <section id="retraite" className="py-12 lg:py-16 px-4 sm:px-6">
            <div
              className="max-w-7xl mx-auto relative rounded-[28px] overflow-hidden bg-[#141414] text-white p-6 sm:p-10 lg:p-16 flex flex-col justify-between gap-12"
              style={{
                backgroundImage:
                  'radial-gradient(circle at top right, rgba(226, 180, 79, 0.16), transparent 55%)',
              }}
            >
              <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-5 pt-2">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                  Nature, Climat & Autonomie
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-white text-balance">
                  Un climat idéal au cœur du vivant.
                </h2>

                <p className="text-base leading-[26px] text-white/85 text-pretty">
                  Bordée par un parc protégé où s’épanouissent toucans, singes, pizotes et perroquets, la maison vit en totale autonomie grâce à ses panneaux solaires et son puits d’eau pure, rafraîchie par une brise permanente.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenBooking('Planification de retraite bien-être')
                  }
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 text-white px-6 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white/20 whitespace-nowrap"
                >
                  Planifier votre retraite
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                {WELLNESS_PILLARS.map((pillar) => {
                  const Icon = WELLNESS_ICONS[pillar.id as keyof typeof WELLNESS_ICONS];
                  return (
                    <article
                      key={pillar.id}
                      className="rounded-[24px] bg-white text-[#141414] p-6 shadow-sm flex flex-col gap-3 h-full"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#141414]">
                        {pillar.step}
                      </h3>
                      <p className="text-sm leading-[22px] text-[#555553] text-pretty">
                        {pillar.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 6 : Art de vivre & Gastronomie */}
          <section id="art-de-vivre" className="py-16 lg:py-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col items-start gap-6">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
                  Art de vivre & Alentours
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
                  Liberté à la villa, lodges de haut standing autour.
                </h2>

                <p className="text-base leading-[26px] text-[#555553] text-pretty">
                  Préparez votre café ou votre thé en toute indépendance dans votre chambre, cuisinez face au jardin ou profitez des nombreux lodges de haut standing autour de la maison pour savourer une cuisine de qualité lorsque vous n’avez pas envie de cuisiner.
                </p>

                <div className="w-full pt-3 border-t border-[#D9D7D0] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#141414]">
                  <span>Lodges de haut standing voisins</span>
                  <span aria-hidden="true" className="text-[#807664]">·</span>
                  <span>Cuisine de qualité</span>
                  <span aria-hidden="true" className="text-[#807664]">·</span>
                  <span>Plages à 5–10 min en voiture</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenBooking('Séjour avec service de chef privé')
                  }
                  className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap"
                >
                  Réserver votre séjour
                </button>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7 rounded-[28px] overflow-hidden aspect-[3/4] bg-[#EFEEEA] relative">
                  <VillaImage
                    src="/images/gallery/cuisine-table-ananas.jpg"
                    alt="Table en teck dressée avec fruits tropicaux devant la cuisine ouverte de Casa Ventana"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    onZoom={() => setLightboxSrc('/images/gallery/cuisine-table-ananas.jpg')}
                    zoomLabel="Agrandir la table et la cuisine ouverte"
                  />
                </div>

                <div className="sm:col-span-5 sm:pt-8">
                  <div className="rounded-[28px] bg-[#EFEEEA] border border-[#D9D7D0]/70 p-6 flex flex-col gap-5">
                    <div className="flex items-center justify-between border-b border-[#D9D7D0] pb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                        Au fil du jour
                      </span>
                      <Clock className="w-4 h-4 text-[#807664]" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-4">
                      {CULINARY_MOMENTS.map((moment) => (
                        <div key={moment.time} className="flex flex-col gap-1">
                          <span className="text-xs font-medium text-[#795900] tabular-nums">
                            {moment.time}
                          </span>
                          <h3 className="font-display text-xl text-[#141414]">
                            {moment.title}
                          </h3>
                          <p className="text-xs leading-relaxed text-[#555553]">
                            {moment.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7 : Tarifs, Location privative & Localisation */}
          <section id="tarifs" className="pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto rounded-[28px] bg-[#141414] text-white p-8 sm:p-12 lg:p-16 flex flex-col gap-10">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
                <div className="flex flex-col gap-3 max-w-2xl">
                  <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                    Location privative entière
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-white text-balance">
                    La villa entière, rien que pour vous.
                  </h2>
                  <p className="text-base leading-[26px] text-white/80 text-pretty">
                    Casa Ventana se loue exclusivement dans son intégralité : 1 chambre principale et 2 chambres supplémentaires indépendantes (grande salle de bain avec grande douche, frigidaire, café et thé) à Matapalo, Puntarenas.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-7 py-3.5 text-sm font-medium transition-colors duration-150 hover:bg-[#F2F1ED] shrink-0 whitespace-nowrap"
                >
                  Vérifier la disponibilité
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SEASONAL_RATES.map((tier) => (
                  <div
                    key={tier.season}
                    className="rounded-[24px] bg-white/5 border border-white/10 p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-medium text-[#E2B44F]">
                        {tier.period}
                      </span>
                      <h3 className="font-display text-2xl text-white">
                        {tier.season}
                      </h3>
                      <p className="text-sm text-white/75">{tier.note}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-baseline justify-between tabular-nums">
                      <span className="font-display text-3xl text-white">
                        {tier.ratePerNight} $ <span className="text-sm font-sans text-white/70">/ nuit</span>
                      </span>
                      <span className="text-xs text-white/70">{tier.minStay}</span>
                    </div>
                  </div>
                ))}

                {/* Location & Included Services Card */}
                <div className="rounded-[24px] bg-white/5 border border-white/10 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2B44F]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      Playa Matapalo · Costa Rica
                    </span>
                    <h3 className="font-display text-2xl text-white">
                      Atouts & Alentours
                    </h3>
                    <ul className="space-y-1.5 text-sm text-white/80 mt-1">
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E2B44F] shrink-0" aria-hidden="true" />
                        <span>Premières plages à 5–10 min en voiture</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E2B44F] shrink-0" aria-hidden="true" />
                        <span>Lodges de haut standing à proximité</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#E2B44F] shrink-0" aria-hidden="true" />
                        <span>Panneaux solaires & eau de puits pure</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer
          id="contact"
          className="bg-white rounded-t-[28px] pt-16 overflow-hidden border-t border-[#D9D7D0]/50"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  Casa Ventana
                </span>
                <p className="text-sm leading-[22px] text-[#555553]">
                  Une villa privée d’exception à Matapalo, Puntarenas.
                </p>
                <p className="text-sm leading-[22px] text-[#555553]">
                  Playa Matapalo, Canton d’Aguirre
                  <br />
                  Puntarenas, Costa Rica
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  La Villa
                </span>
                <a
                  href="#chambres"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Chambres & Suites
                </a>
                <a
                  href="#espaces"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Espaces communs
                </a>
                <a
                  href="#retraite"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Bien-être
                </a>
                <a
                  href="#art-de-vivre"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Art de vivre
                </a>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  Contact
                </span>
                <a
                  href="mailto:bonjour@casaventana.cr"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  bonjour@casaventana.cr
                </a>
                <span className="text-sm text-[#555553] tabular-nums">
                  +506 2777 0148
                </span>
                <span className="text-sm text-[#555553] tabular-nums">
                  3 chambres · 6 voyageurs · Piscine
                </span>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  Découvrir
                </span>
                <a
                  href="#galerie"
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Galerie photo
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  Disponibilités
                </button>
              </div>
            </div>

            <div className="border-t border-[#D9D7D0] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#555553]">
              <p className="text-sm">© 2026 Casa Ventana. Tous droits réservés.</p>
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="text-sm hover:text-[#141414] transition-colors"
                >
                  Politique de confidentialité
                </button>
                <button
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="text-sm hover:text-[#141414] transition-colors"
                >
                  Conditions générales
                </button>
              </div>
            </div>
          </div>

          {/* Giant Display Wordmark */}
          <div
            className="w-full px-4 sm:px-8 pt-4 select-none overflow-hidden"
            aria-hidden="true"
          >
            <p
              className="font-display text-[#141414] text-center leading-none tracking-tight whitespace-nowrap"
              style={{
                fontSize: 'clamp(56px, 16vw, 224px)',
                lineHeight: 0.85,
              }}
            >
              Casa ventana
            </p>
          </div>
        </footer>

        {bookingOpen && (
          <BookingModal
            key={bookingPreset || 'default'}
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            initialSubject={bookingPreset}
          />
        )}

        <LightboxModal
          activeImageSrc={lightboxSrc}
          onClose={() => setLightboxSrc(null)}
          onSelectImage={(src) => setLightboxSrc(src)}
        />

        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
