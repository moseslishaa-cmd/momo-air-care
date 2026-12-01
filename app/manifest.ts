import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MOMO Air Care',
    short_name: 'MOMO Air Care',
    description: 'Air duct & dryer vent cleaning specialists serving North & Central New Jersey.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#FFD400',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
