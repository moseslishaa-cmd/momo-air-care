import type { Metadata } from 'next';
import { ThankYouPage } from '@/components/ThankYouPage';

// Post-conversion page: not for search engines (also disallowed in robots.ts).
export const metadata: Metadata = {
  title: 'Thank You, Booking Received',
  description: 'Your booking request was received. Here is what happens next.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ThankYouPage />;
}
