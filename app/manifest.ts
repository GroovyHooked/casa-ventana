import type { MetadataRoute } from 'next';
import { SITE_NAME } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} · Private Jungle Villa, Osa Peninsula`,
    short_name: SITE_NAME,
    description:
      'Private 3-bedroom luxury jungle villa with infinity ocean-view pool in Cabo Matapalo, Osa Peninsula, Costa Rica.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#F7F6F2',
    theme_color: '#141414',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
