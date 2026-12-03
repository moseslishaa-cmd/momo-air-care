import type { Metadata } from 'next';
import { ContactPageBody } from '@/components/ContactPageBody';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us: Free Quotes & Fast Scheduling',
  description:
    'Contact MOMO Air Care for air duct, dryer vent, furnace, and HVAC services in North & Central New Jersey. Call 1-800-260-2626 or request a free quote online.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact MOMO Air Care',
    description: 'Free quotes, fast local scheduling, honest answers. Call 1-800-260-2626.',
    url: `${SITE.url}/contact`,
  },
};

export default function Page() {
  return <ContactPageBody />;
}
