"use client";

import { useState, useMemo, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wind, Trees, Sun, MapPin, Clock, Check, Calendar } from "lucide-react";
import type { VillaPageData } from "@/lib/villa-data";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";
import { calculateStay } from "@/lib/availability";
import { useAvailability } from "@/hooks/use-availability";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  GUIDE_PATHS,
  LEGAL_PATHS,
  LOGO_IMAGE_PATH,
  SITE_NAME,
} from "@/lib/site-config";
import Navbar from "./Navbar";
import VillaImage from "./VillaImage";
import RoomsSection from "./RoomsSection";
import SpacesSection from "./SpacesSection";
import GallerySection from "./GallerySection";
import AccessSection from "./AccessSection";
import FaqSection from "./FaqSection";
import AvailabilityCalendar from "./AvailabilityCalendar";

import type { LegalDocType } from "./LegalModal";

const BookingModal = dynamic(() => import("./BookingModal"), { ssr: false });
const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });
const LegalModal = dynamic(() => import("./LegalModal"), { ssr: false });

const WELLNESS_ICONS = {
  souffle: Wind,
  faune: Trees,
  autonomie: Sun,
} as const;

export default function CasaVentanaApp({ data }: { data: VillaPageData }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState("");
  const [selectedArrival, setSelectedArrival] = useState("");
  const [selectedDeparture, setSelectedDeparture] = useState("");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const { locale, t } = useLanguage();
  const { status: availabilityStatus, unavailableSet } = useAvailability(true);
  const legalPaths = LEGAL_PATHS[locale];
  const guidePaths = GUIDE_PATHS[locale];

  const inlineEstimate = useMemo(() => {
    const stay = calculateStay(selectedArrival, selectedDeparture);
    if (!stay || stay.nights <= 0 || !stay.meetsMinStay) return null;
    return {
      ...stay,
      seasonLabel:
        stay.season === "high"
          ? t.bookingModal.highSeason
          : t.bookingModal.greenSeason,
    };
  }, [
    selectedArrival,
    selectedDeparture,
    t.bookingModal.highSeason,
    t.bookingModal.greenSeason,
  ]);

  const {
    villaStats,
    rooms,
    commonSpaces,
    wellnessPillars,
    culinaryMoments,
    seasonalRates,
    galleryCategories,
    galleryPhotos,
    faqItems,
  } = data;

  const handleOpenBooking = (presetSubject = "") => {
    setBookingPreset(presetSubject);
    setBookingOpen(true);
    trackEvent("booking_modal_open", {
      locale,
      preset_subject: presetSubject || "general",
    });
  };

  const handleOpenLegal = (
    e: MouseEvent<HTMLAnchorElement>,
    docType: Exclude<LegalDocType, null>,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setLegalDoc(docType);
  };

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]"
    >
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        {/* Section 1 : Hero plein cadre */}
        <section className="px-4 sm:px-6 pt-4 pb-10">
          <div className="max-w-7xl mx-auto relative rounded-[28px] overflow-hidden min-h-[560px] sm:min-h-[620px] lg:min-h-[700px] flex flex-col justify-between">
              <div className="absolute inset-0">
                <VillaImage
                  src="/images/gallery/villa-crepuscule-jardin.jpg"
                  alt={t.hero.imageAlt}
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  onZoom={() =>
                    setLightboxSrc(
                      "/images/gallery/villa-crepuscule-jardin.jpg",
                    )
                  }
                  zoomLabel={t.hero.imageZoomLabel}
                />
              </div>
              <div
                className="absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Bloc haut : localisation & titre au-dessus du toit */}
              <div className="relative z-10 text-center px-6 pt-8 sm:pt-10 lg:pt-12 max-w-4xl mx-auto">
                <h1 className="flex flex-col items-center gap-2.5 sm:gap-3">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[1.5px] text-white/95 drop-shadow-sm">
                    {t.hero.locationTag}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl lg:text-[68px] lg:leading-[1.06] tracking-[-1.2px] text-white text-balance drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
                    {t.hero.title}
                  </span>
                </h1>
              </div>

              {/* Bloc bas : sous-titre & actions sur la pelouse */}
              <div className="relative z-10 text-center px-6 pb-8 sm:pb-10 lg:pb-12 max-w-2xl mx-auto flex flex-col items-center gap-4 sm:gap-5">
                <p className="text-sm sm:text-base lg:text-lg leading-[24px] sm:leading-[26px] text-white/95 max-w-xl text-pretty drop-shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking()}
                    className="inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-6 py-3 text-sm font-medium shadow-sm transition-colors duration-150 hover:bg-[#F2F1ED] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    {t.hero.ctaPrimary}
                  </button>

                  <a
                    href="#villa"
                    className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/15 backdrop-blur-sm text-white px-6 py-3 text-sm font-medium transition-colors duration-150 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
                  >
                    {t.hero.ctaSecondary}
                  </a>
                </div>
              </div>
            </div>

            {/* Full-width 4-Column Villa Summary Strip */}
            <div className="max-w-7xl mx-auto mt-8 pt-6 pb-6 border-b border-[#D9D7D0] grid grid-cols-2 lg:grid-cols-4 gap-6">
              {villaStats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#555553]">
                    {stat.label}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl text-[#141414] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#6B6253]">{stat.detail}</span>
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
                    src="/images/gallery/vue-aerienne-jungle-ocean.jpg"
                    alt={t.villaSection.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onZoom={() =>
                      setLightboxSrc(
                        "/images/gallery/vue-aerienne-jungle-ocean.jpg",
                      )
                    }
                    zoomLabel={t.villaSection.imageZoomLabel}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col items-start gap-6">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#F7F6F2] p-2 shadow-sm border border-[#D9D7D0]/60 flex items-center justify-center shrink-0">
                  <Image
                    src={LOGO_IMAGE_PATH}
                    alt={`${SITE_NAME} — Cabo Matapalo, Costa Rica`}
                    width={128}
                    height={128}
                    sizes="(max-width: 640px) 112px, 128px"
                    className="w-full h-full object-contain"
                  />
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
                  {t.villaSection.eyebrow}
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
                  {t.villaSection.title}
                </h2>

                <p className="text-base leading-[26px] text-[#555553] max-w-prose text-pretty">
                  {t.villaSection.description}
                </p>

                <div className="w-full pt-4 border-t border-[#D9D7D0] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#555553] tabular-nums">
                  <span>{t.villaSection.highlights[0]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.villaSection.highlights[1]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.villaSection.highlights[2]}</span>
                </div>

                <a
                  href="#chambres"
                  className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap"
                >
                  {t.villaSection.cta}
                </a>
              </div>
            </div>
          </section>

          {/* Section 3 : Espaces Communs */}
          <SpacesSection
            commonSpaces={commonSpaces}
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={(src) => setLightboxSrc(src)}
          />

          {/* Section 3b : Galerie photo */}
          <GallerySection
            categories={galleryCategories}
            photos={galleryPhotos}
            onOpenLightbox={(src) => setLightboxSrc(src)}
          />

          {/* Section 4 : Chambres & Refuges */}
          <RoomsSection
            rooms={rooms}
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={(src) => setLightboxSrc(src)}
          />

          {/* Section 5 : Bien-être & Retraite */}
          <section id="retraite" className="py-12 lg:py-16 px-4 sm:px-6">
            <div
              className="max-w-7xl mx-auto relative rounded-[28px] overflow-hidden bg-[#141414] text-white p-6 sm:p-10 lg:p-16 flex flex-col justify-between gap-12"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top right, rgba(226, 180, 79, 0.16), transparent 55%)",
              }}
            >
              <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-5 pt-2">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                  {t.retreatSection.eyebrow}
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-white text-balance">
                  {t.retreatSection.title}
                </h2>

                <p className="text-base leading-[26px] text-white/85 text-pretty">
                  {t.retreatSection.description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenBooking(t.retreatSection.bookingSubject)
                    }
                    className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 text-white px-6 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white/20 whitespace-nowrap"
                  >
                    {t.retreatSection.cta}
                  </button>
                  <Link
                    href={guidePaths.osa}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-[#F2F1ED] whitespace-nowrap"
                  >
                    <span>{t.retreatSection.guideLink}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                {wellnessPillars.map((pillar) => {
                  const Icon = WELLNESS_ICONS[pillar.id];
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
                  {t.lifestyleSection.eyebrow}
                </span>

                <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
                  {t.lifestyleSection.title}
                </h2>

                <p className="text-base leading-[26px] text-[#555553] text-pretty">
                  {t.lifestyleSection.description}
                </p>

                <div className="w-full pt-3 border-t border-[#D9D7D0] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#141414]">
                  <span>{t.lifestyleSection.highlights[0]}</span>
                  <span aria-hidden="true" className="text-[#6B6253]">
                    ·
                  </span>
                  <span>{t.lifestyleSection.highlights[1]}</span>
                  <span aria-hidden="true" className="text-[#6B6253]">
                    ·
                  </span>
                  <span>{t.lifestyleSection.highlights[2]}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleOpenBooking(t.lifestyleSection.bookingSubject)
                  }
                  className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] whitespace-nowrap"
                >
                  {t.lifestyleSection.cta}
                </button>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7 rounded-[28px] overflow-hidden aspect-[3/4] bg-[#EFEEEA] relative">
                  <VillaImage
                    src="/images/gallery/cuisine-table-ananas.jpg"
                    alt={t.lifestyleSection.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    onZoom={() =>
                      setLightboxSrc("/images/gallery/cuisine-table-ananas.jpg")
                    }
                    zoomLabel={t.lifestyleSection.imageZoomLabel}
                  />
                </div>

                <div className="sm:col-span-5 sm:pt-8">
                  <div className="rounded-[28px] bg-[#EFEEEA] border border-[#D9D7D0]/70 p-6 flex flex-col gap-5">
                    <div className="flex items-center justify-between border-b border-[#D9D7D0] pb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                        {t.lifestyleSection.cardTitle}
                      </span>
                      <Clock
                        className="w-4 h-4 text-[#6B6253]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex flex-col gap-4">
                      {culinaryMoments.map((moment) => (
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

          {/* Section 6b : S'y rendre & infos pratiques */}
          <AccessSection onOpenBooking={handleOpenBooking} />

          {/* Section 7 : Tarifs, Location privative & Localisation */}
          <section id="tarifs" className="scroll-mt-18 pb-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto rounded-[28px] bg-[#141414] text-white p-8 sm:p-12 lg:p-16 flex flex-col gap-10">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
                <div className="flex flex-col gap-3 max-w-2xl">
                  <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                    {t.ratesSection.eyebrow}
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-white text-balance">
                    {t.ratesSection.title}
                  </h2>
                  <p className="text-base leading-[26px] text-white/80 text-pretty">
                    {t.ratesSection.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-7 py-3.5 text-sm font-medium transition-colors duration-150 hover:bg-[#F2F1ED] shrink-0 whitespace-nowrap"
                >
                  {t.ratesSection.cta}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {seasonalRates.map((tier) => (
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
                        {locale === "fr"
                          ? `${tier.ratePerNight} $`
                          : `$${tier.ratePerNight}`}{" "}
                        <span className="text-sm font-sans text-white/70">
                          {t.ratesSection.perNight}
                        </span>
                      </span>
                      <span className="text-xs text-white/70">
                        {tier.minStay}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Location & Included Services Card */}
                <div className="rounded-[24px] bg-white/5 border border-white/10 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2B44F]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.ratesSection.locationCard.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl text-white">
                      {t.ratesSection.locationCard.title}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-white/80 mt-1">
                      {t.ratesSection.locationCard.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#E2B44F] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Live Availability Calendar */}
              <div className="pt-8 border-t border-white/15 flex flex-col gap-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div className="flex flex-col gap-2 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#E2B44F]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.availability.sectionEyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white">
                      {t.availability.sectionTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/75 text-pretty">
                      {t.availability.sectionSubtitle}
                    </p>
                  </div>

                  {inlineEstimate && (
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="text-sm tabular-nums text-white/85">
                        <span className="font-semibold text-white">
                          {inlineEstimate.nights}{" "}
                          {inlineEstimate.nights > 1
                            ? t.bookingModal.nightPlural
                            : t.bookingModal.nightSingular}
                        </span>{" "}
                        · {inlineEstimate.seasonLabel} ·{" "}
                        <span className="font-semibold text-[#E2B44F]">
                          {locale === "fr"
                            ? `${inlineEstimate.total.toLocaleString("fr-FR")} $ USD`
                            : `$${inlineEstimate.total.toLocaleString("en-US")} USD`}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenBooking()}
                        className="inline-flex items-center justify-center rounded-full bg-[#E2B44F] text-[#261A00] px-6 py-2.5 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 shrink-0 whitespace-nowrap"
                      >
                        {t.availability.requestSelectedDatesCta}
                      </button>
                    </div>
                  )}
                </div>

                <AvailabilityCalendar
                  arrival={selectedArrival}
                  departure={selectedDeparture}
                  onChange={({ arrival, departure }) => {
                    setSelectedArrival(arrival);
                    setSelectedDeparture(departure);
                  }}
                  unavailableSet={unavailableSet}
                  status={availabilityStatus}
                  variant="dark"
                  monthsToShow={2}
                />
              </div>
            </div>
          </section>

          {/* Section 8 : Questions fréquentes */}
          <FaqSection items={faqItems} onOpenBooking={handleOpenBooking} />
        </main>

        {/* Footer */}
        <footer
          id="contact"
          className="bg-white rounded-t-[28px] pt-16 overflow-hidden border-t border-[#D9D7D0]/50"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
              <div className="lg:col-span-4 flex flex-col items-start gap-4">
                <a
                  href="#top"
                  aria-label={SITE_NAME}
                  className="inline-block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
                >
                  <Image
                    src={LOGO_IMAGE_PATH}
                    alt={`${SITE_NAME} — Cabo Matapalo, Costa Rica`}
                    width={160}
                    height={160}
                    sizes="(max-width: 640px) 144px, 160px"
                    className="w-36 h-36 sm:w-40 sm:h-40 object-contain"
                  />
                </a>
                <p className="text-sm leading-[22px] text-[#555553]">
                  {t.footer.tagline}
                </p>
                <p className="text-sm leading-[22px] text-[#555553]">
                  {t.footer.addressLine1}
                  <br />
                  {t.footer.addressLine2}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  {t.footer.villaHeading}
                </span>
                <a
                  href="#chambres"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.villaLinks.rooms}
                </a>
                <a
                  href="#espaces"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.villaLinks.spaces}
                </a>
                <a
                  href="#retraite"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.villaLinks.wellness}
                </a>
                <a
                  href="#art-de-vivre"
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.villaLinks.lifestyle}
                </a>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  {t.footer.contactHeading}
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={() => trackEvent("contact_email_click", { locale })}
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  onClick={() => trackEvent("contact_phone_click", { locale })}
                  className="text-sm text-[#555553] hover:text-[#141414] transition-colors tabular-nums"
                >
                  {CONTACT_PHONE}
                </a>
                <span className="text-sm text-[#555553] tabular-nums">
                  {t.footer.summaryLine}
                </span>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#141414]">
                  {t.footer.discoverHeading}
                </span>
                <a
                  href="#galerie"
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.galleryLink}
                </a>
                <Link
                  href={guidePaths.osa}
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.osaGuideLink}
                </Link>
                <Link
                  href={guidePaths.access}
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.accessGuideLink}
                </Link>
                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="text-left text-sm text-[#555553] hover:text-[#141414] transition-colors"
                >
                  {t.footer.availabilityButton}
                </button>
              </div>
            </div>

            <div className="border-t border-[#D9D7D0] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#555553]">
              <p className="text-sm">{t.footer.copyright}</p>
              <div className="flex items-center gap-6">
                <Link
                  href={legalPaths.privacy}
                  onClick={(e) => handleOpenLegal(e, "privacy")}
                  className="text-sm hover:text-[#141414] transition-colors"
                >
                  {t.footer.privacy}
                </Link>
                <Link
                  href={legalPaths.terms}
                  onClick={(e) => handleOpenLegal(e, "terms")}
                  className="text-sm hover:text-[#141414] transition-colors"
                >
                  {t.footer.terms}
                </Link>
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
                fontSize: "clamp(56px, 16vw, 224px)",
                lineHeight: 0.85,
              }}
            >
              Finca Ventanas
            </p>
          </div>
        </footer>

        {bookingOpen && (
          <BookingModal
            key={`${bookingPreset || "default"}-${selectedArrival}-${selectedDeparture}`}
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            initialSubject={bookingPreset}
            initialArrival={selectedArrival}
            initialDeparture={selectedDeparture}
          />
        )}

        {lightboxSrc && (
          <LightboxModal
            photos={galleryPhotos}
            activeImageSrc={lightboxSrc}
            onClose={() => setLightboxSrc(null)}
            onSelectImage={(src) => setLightboxSrc(src)}
          />
        )}

        {legalDoc && (
          <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
        )}
      </div>
  );
}
