'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Expand, ImageIcon } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

interface VillaImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  onZoom?: () => void;
  zoomLabel?: string;
}

export default function VillaImage({
  src,
  alt,
  fill = true,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = 'object-cover',
  onZoom,
  zoomLabel,
}: VillaImageProps) {
  const [hasError, setHasError] = useState(false);
  const { t } = useLanguage();
  const resolvedZoomLabel = zoomLabel ?? t.villaImage.defaultZoomLabel;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#EFEEEA] via-[#E3E2DF] to-[#D9D7D0] flex flex-col items-center justify-center p-6 text-center text-[#555553]"
      >
        <ImageIcon className="w-7 h-7 mb-2 text-[#6B6253]" strokeWidth={1.5} />
        <p className="font-display text-lg text-[#141414]">Finca Ventanas</p>
        <p className="text-xs text-[#555553] max-w-xs mt-1">{alt}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full group">
      <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        onError={() => setHasError(true)}
        className={className}
      />
      {onZoom && (
        <button
          type="button"
          onClick={onZoom}
          aria-label={resolvedZoomLabel}
          className="absolute bottom-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#141414]/70 text-white backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-[#141414] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Expand className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
