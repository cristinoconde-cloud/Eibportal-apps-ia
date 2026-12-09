import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'EIB Portal Apps IA',
    short_name: 'EIB Portal',
    description: 'Portal corporativo de aplicaciones de inteligencia artificial',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f7fa',
    theme_color: '#1e3a5f',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
