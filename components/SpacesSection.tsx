'use client';

import { Compass, Sun, Wind } from 'lucide-react';
import { COMMON_SPACES } from '@/lib/villa-data';
import VillaImage from './VillaImage';

interface SpacesSectionProps {
  onOpenBooking: (presetSubject?: string) => void;
  onOpenLightbox: (imageSrc: string) => void;
}

export default function SpacesSection({
  onOpenBooking,
  onOpenLightbox,
}: SpacesSectionProps) {
  return (
    <section id="espaces" className="py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              Espaces communs
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
              Les espaces à partager.
            </h2>
            <p className="text-base leading-[26px] text-[#555553] text-pretty">
              Des espaces ouverts sur l’océan et la forêt tropicale, rafraîchis par une petite brise permanente pour ne jamais avoir chaud, à deux pas d’un parc protégé.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white self-start md:self-auto shrink-0 whitespace-nowrap"
          >
            Vérifier la disponibilité
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {COMMON_SPACES.map((space) => (
            <article
              key={space.id}
              className="rounded-[24px] bg-white p-4 shadow-sm border border-[#D9D7D0]/50 flex flex-col gap-4 h-full"
            >
              <div className="rounded-[16px] overflow-hidden aspect-[4/3] bg-[#EFEEEA]">
                <VillaImage
                  src={space.image}
                  alt={space.imageAlt}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onZoom={() => onOpenLightbox(space.image)}
                  zoomLabel={`Agrandir ${space.title}`}
                />
              </div>
              <div className="px-2 pb-2 flex flex-col gap-2">
                <span className="text-xs font-medium text-[#795900] tabular-nums">
                  {space.number} · {space.dimensions}
                </span>
                <h3 className="font-display text-[28px] leading-[32px] tracking-[-0.25px] text-[#141414]">
                  {space.title}
                </h3>
                <p className="text-sm leading-[22px] text-[#555553] text-pretty">
                  {space.description}
                </p>
              </div>
            </article>
          ))}

          {/* Architectural Feature Card for Terrasse & Yoga Deck */}
          <article className="rounded-[24px] bg-[#141414] text-white p-6 shadow-sm flex flex-col justify-between gap-6 h-full">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#E2B44F] tabular-nums">
                  03 · Parc protégé voisin
                </span>
                <span className="w-10 h-10 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center">
                  <Sun className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <h3 className="font-display text-[28px] leading-[32px] tracking-[-0.25px] text-white">
                Terrasse & Observation
              </h3>

              <p className="text-sm leading-[22px] text-white/80 text-pretty">
                Depuis la terrasse bercée par la brise, observez les toucans, singes, pizotes et perroquets qui s’épanouissent dans le parc protégé voisin.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-white/75 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#E2B44F]" aria-hidden="true" />
                  Vue océan & canopée
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-[#E2B44F]" aria-hidden="true" />
                  Brise permanente
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenBooking('Demande d’informations — Retraite & Yoga Deck')
                }
                className="w-full inline-flex items-center justify-center rounded-full bg-white text-[#141414] px-4 py-2.5 text-sm font-medium hover:bg-[#F2F1ED] transition-colors duration-150"
              >
                Planifier une séance privée
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
