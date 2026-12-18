'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import {
  getGalleryCategories,
  getGalleryPhotos,
  type GalleryCategory,
} from '@/lib/villa-data';
import { useLanguage } from '@/lib/i18n';

interface GallerySectionProps {
  onOpenLightbox: (imageSrc: string) => void;
}

export default function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const { locale, t } = useLanguage();

  const categories = getGalleryCategories(locale);
  const photos = getGalleryPhotos(locale);

  const thumbnailStripRef = useRef<HTMLDivElement | null>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasMountedRef = useRef(false);

  const filteredPhotos =
    activeCategory === 'all'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory);

  const safeIndex = activeIndex < filteredPhotos.length ? activeIndex : 0;
  const activePhoto = filteredPhotos[safeIndex] ?? filteredPhotos[0];

  const goTo = useCallback(
    (index: number) => {
      if (filteredPhotos.length === 0) return;
      const normalized =
        ((index % filteredPhotos.length) + filteredPhotos.length) % filteredPhotos.length;
      setActiveIndex(normalized);
    },
    [filteredPhotos.length]
  );

  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);
  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const container = thumbnailStripRef.current;
    const activeThumb = thumbnailRefs.current[safeIndex];
    if (container && activeThumb) {
      const containerRect = container.getBoundingClientRect();
      const thumbRect = activeThumb.getBoundingClientRect();
      const targetLeft =
        container.scrollLeft +
        (thumbRect.left - containerRect.left) -
        container.clientWidth / 2 +
        thumbRect.width / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  }, [safeIndex, activeCategory]);

  const handleCategoryChange = (category: 'all' | GalleryCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  if (!activePhoto) return null;

  return (
    <section id="galerie" className="py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
              {t.gallerySection.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[60px] lg:leading-[64px] tracking-[-1px] text-[#141414] text-balance">
              {t.gallerySection.title}
            </h2>
            <p className="text-base leading-[26px] text-[#555553] text-pretty">
              {t.gallerySection.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.gallerySection.tablistAriaLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  id={`gallery-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="gallery-panel"
                  onClick={() => handleCategoryChange(category.id)}
                  className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#141414] text-white'
                      : 'border border-[#D9D7D0] bg-white/70 text-[#555553] hover:bg-white hover:text-[#141414]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Viewer Card */}
        <div
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${activeCategory}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            }
          }}
          aria-roledescription="carousel"
          aria-label={t.gallerySection.carouselAriaLabel}
          className="rounded-[28px] bg-[#141414] border border-[#D9D7D0]/30 shadow-lg overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
        >
          {/* Stage */}
          <div className="relative h-[360px] sm:h-[480px] lg:h-[580px] w-full overflow-hidden select-none">
            <Image
              src={activePhoto.src}
              alt=""
              fill
              sizes="100vw"
              aria-hidden="true"
              className="object-cover scale-110 blur-2xl opacity-30 pointer-events-none"
            />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full"
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-contain p-2 sm:p-4"
                />
              </motion.div>
            </AnimatePresence>

            <div
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Top-right counter & fullscreen trigger */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/90 tabular-nums">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredPhotos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => onOpenLightbox(activePhoto.src)}
                aria-label={`${t.gallerySection.fullscreenPrefix} ${activePhoto.title}`}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 transition-colors"
              >
                <Expand className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Prev / Next Navigation Buttons */}
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.gallerySection.prevPhoto}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={t.gallerySection.nextPhoto}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Caption */}
            <div className="absolute inset-x-0 bottom-0 z-10 px-6 sm:px-8 pb-5 pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pointer-events-none">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {activePhoto.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="bg-[#1C1C1A] border-t border-white/10 px-3 sm:px-4 py-3">
            <div
              ref={thumbnailStripRef}
              role="listbox"
              aria-label={t.gallerySection.thumbnailsAriaLabel}
              className="flex items-center gap-2.5 overflow-x-auto pb-1 scroll-smooth [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.22)_transparent]"
            >
              {filteredPhotos.map((photo, index) => {
                const isSelected = index === safeIndex;
                return (
                  <button
                    key={photo.src}
                    ref={(el) => {
                      thumbnailRefs.current[index] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    aria-label={photo.title}
                    onClick={() => goTo(index)}
                    className={`relative w-20 h-14 sm:w-24 sm:h-16 rounded-[12px] overflow-hidden shrink-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B44F] ${
                      isSelected
                        ? 'ring-2 ring-[#E2B44F] opacity-100 scale-[1.03]'
                        : 'opacity-45 hover:opacity-85'
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
