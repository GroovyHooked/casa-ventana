'use client';

import { useState } from 'react';
import { Users, Check } from 'lucide-react';
import { getRooms, type RoomItem } from '@/lib/villa-data';
import { useLanguage } from '@/lib/i18n';
import VillaImage from './VillaImage';

interface RoomsSectionProps {
  onOpenBooking: (presetSubject?: string) => void;
  onOpenLightbox: (imageSrc: string) => void;
}

type FilterKey = 'all' | RoomItem['id'];

export default function RoomsSection({
  onOpenBooking,
  onOpenLightbox,
}: RoomsSectionProps) {
  const [selectedView, setSelectedView] = useState<FilterKey>('all');
  const { locale, t } = useLanguage();
  const rooms = getRooms(locale);

  return (
    <section id="chambres" className="py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              {t.roomsSection.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
              {t.roomsSection.title}
            </h2>
            <p className="text-base leading-[26px] text-[#555553] text-pretty">
              {t.roomsSection.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-5 py-2.5 text-sm font-medium transition-colors duration-150 hover:bg-white self-start lg:self-auto shrink-0 whitespace-nowrap"
          >
            {t.roomsSection.cta}
          </button>
        </div>

        {/* Interactive Suite Filter / View Switcher */}
        <div
          role="tablist"
          aria-label={t.roomsSection.tablistAriaLabel}
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#EFEEEA] border border-[#D9D7D0]/60 mb-10"
        >
          <button
            id="rooms-tab-all"
            type="button"
            role="tab"
            aria-selected={selectedView === 'all'}
            aria-controls="rooms-panel-all"
            onClick={() => setSelectedView('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              selectedView === 'all'
                ? 'bg-white text-[#141414] shadow-sm'
                : 'text-[#555553] hover:text-[#141414]'
            }`}
          >
            {t.roomsSection.allSuitesTab}
          </button>
          {rooms.map((room) => (
            <button
              key={room.id}
              id={`rooms-tab-${room.id}`}
              type="button"
              role="tab"
              aria-selected={selectedView === room.id}
              aria-controls={`rooms-panel-${room.id}`}
              onClick={() => setSelectedView(room.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                selectedView === room.id
                  ? 'bg-white text-[#141414] shadow-sm'
                  : 'text-[#555553] hover:text-[#141414]'
              }`}
            >
              {room.name} · <span className="tabular-nums">{room.surface}</span>
            </button>
          ))}
        </div>

        {/* View 1: 3-Column Room Cards Grid */}
        <div
          id="rooms-panel-all"
          role="tabpanel"
          aria-labelledby="rooms-tab-all"
          hidden={selectedView !== 'all'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {rooms.map((room) => (
            <article
              key={room.id}
              className="rounded-[24px] bg-white p-4 shadow-sm border border-[#D9D7D0]/50 flex flex-col justify-between gap-5 h-full transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex flex-col gap-4">
                <div className="relative rounded-[16px] overflow-hidden aspect-[4/3] bg-[#EFEEEA]">
                  <VillaImage
                    src={room.image}
                    alt={room.imageAlt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    onZoom={() => onOpenLightbox(room.image)}
                    zoomLabel={`${t.roomsSection.zoomPrefix} ${room.name}`}
                  />
                  <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold tracking-[0.3px] text-[#141414] shadow-sm">
                    {room.buildingLabel}
                  </span>
                </div>

                <div className="px-2 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#795900]">
                    <span>{room.indexLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{room.viewLabel}</span>
                  </div>

                  <h3 className="font-display text-[28px] leading-[32px] tracking-[-0.25px] text-[#141414]">
                    {room.name}
                  </h3>

                  <p className="text-sm leading-[22px] text-[#555553] text-pretty">
                    {room.shortDescription}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-[#555553] pt-1 tabular-nums">
                    <Users className="w-4 h-4 text-[#807664]" aria-hidden="true" />
                    <span>
                      {room.capacity} · {room.surface} · {room.bedding}
                    </span>
                  </div>

                  <ul className="pt-2 border-t border-[#EFEEEA] space-y-1.5 text-xs text-[#555553]">
                    {room.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <Check
                          className="w-3.5 h-3.5 text-[#795900] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <footer className="px-2 pb-2 pt-3 border-t border-[#EFEEEA] flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedView(room.id)}
                  className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-white text-[#141414] px-4 py-2 text-sm font-medium hover:bg-[#F2F1ED] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {t.roomsSection.details}
                </button>
              </footer>
            </article>
          ))}
        </div>

        {/* View 2: Focused Suite Editorial Spotlights (kept in DOM for full crawlability & ARIA tabpanels) */}
        {rooms.map((room) => (
          <div
            key={room.id}
            id={`rooms-panel-${room.id}`}
            role="tabpanel"
            aria-labelledby={`rooms-tab-${room.id}`}
            hidden={selectedView !== room.id}
            className="rounded-[28px] bg-white border border-[#D9D7D0]/60 p-6 sm:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] bg-[#EFEEEA]">
                  <VillaImage
                    src={room.image}
                    alt={room.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onZoom={() => onOpenLightbox(room.image)}
                    zoomLabel={`${t.roomsSection.zoomPrefix} ${room.name}`}
                  />
                  <span className="pointer-events-none absolute top-4 left-4 inline-flex items-center rounded-full bg-white/92 backdrop-blur-sm px-3.5 py-1.5 text-xs font-semibold tracking-[0.3px] text-[#141414] shadow-sm">
                    {room.buildingLabel}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col items-start gap-5">
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                  {room.indexLabel} · {room.levelLabel}
                </span>

                <h3 className="font-display text-4xl sm:text-5xl text-[#141414]">
                  {room.name}
                </h3>

                <p className="text-base leading-[26px] text-[#555553] max-w-prose text-pretty">
                  {room.longDescription}
                </p>

                <ul className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EFEEEA]">
                  {room.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 text-sm text-[#141414] tabular-nums"
                    >
                      <Check
                        className="w-4 h-4 text-[#795900] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        `${t.roomsSection.bookingSubjectPrefix} ${room.name}`
                      )
                    }
                    className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
                  >
                    {t.roomsSection.cta}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedView('all')}
                    className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-5 py-3 text-sm font-medium transition-colors duration-150 hover:bg-[#F2F1ED] whitespace-nowrap"
                  >
                    {t.roomsSection.viewAllRooms}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
