'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PHOTOS } from '@/lib/villa-data';

interface LightboxModalProps {
  activeImageSrc: string | null;
  onClose: () => void;
  onSelectImage: (src: string) => void;
}

export default function LightboxModal({
  activeImageSrc,
  onClose,
  onSelectImage,
}: LightboxModalProps) {
  const currentIndex = activeImageSrc
    ? GALLERY_PHOTOS.findIndex((p) => p.src === activeImageSrc)
    : -1;

  const currentPhoto =
    currentIndex >= 0 ? GALLERY_PHOTOS[currentIndex] : GALLERY_PHOTOS[0];

  useEffect(() => {
    if (!activeImageSrc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const nextIdx = (currentIndex + 1) % GALLERY_PHOTOS.length;
        onSelectImage(GALLERY_PHOTOS[nextIdx].src);
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx =
          (currentIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
        onSelectImage(GALLERY_PHOTOS[prevIdx].src);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeImageSrc, currentIndex, onClose, onSelectImage]);

  if (!activeImageSrc) return null;

  const goPrev = () => {
    const prevIdx =
      (currentIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    onSelectImage(GALLERY_PHOTOS[prevIdx].src);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % GALLERY_PHOTOS.length;
    onSelectImage(GALLERY_PHOTOS[nextIdx].src);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={currentPhoto.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer la galerie"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goPrev}
        aria-label="Photographie précédente"
        className="absolute left-3 sm:left-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Photographie suivante"
        className="absolute right-3 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      <div className="max-w-5xl w-full flex flex-col items-center gap-4">
        <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-[24px] overflow-hidden bg-black/40">
          <Image
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </div>

        <div className="text-center text-white flex flex-col gap-1">
          <p className="font-display text-2xl">{currentPhoto.title}</p>
          <p className="text-sm text-white/75 tabular-nums">
            {currentPhoto.subtitle} · {currentIndex + 1} / {GALLERY_PHOTOS.length}
          </p>
        </div>
      </div>
    </div>
  );
}
