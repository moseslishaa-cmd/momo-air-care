import type { Metadata } from 'next';
import { ServiceAreasPage } from '@/components/ServiceAreasPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Service Areas: North & Central New Jersey',
  description:
    'MOMO Air Care serves North & Central New Jersey: Newark, Jersey City, Hoboken, Paterson, Edison, Montclair, Morristown, Princeton and surrounding communities.',
  alternates: { canonical: '/service-areas' },
  openGraph: {
    title: 'Service Areas | MOMO Air Care',
    description: 'Air duct & dryer vent cleaning across North & Central New Jersey, find your city.',
    url: `${SITE.url}/service-areas`,
  },
};

export default function Page() {
  return <ServiceAreasPage />;
}
