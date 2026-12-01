import type { Metadata } from 'next';
import { AboutPage } from '@/components/AboutPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us: Local Air Care Specialists',
  description:
    'MOMO Air Care is a local, licensed and insured team serving North & Central New Jersey with photo-documented air duct, dryer vent, furnace, and HVAC services.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About MOMO Air Care',
    description: 'The local team behind cleaner air in New Jersey, honest pricing, photo proof, real results.',
    url: `${SITE.url}/about`,
  },
};

export default function Page() {
  return <AboutPage />;
}
