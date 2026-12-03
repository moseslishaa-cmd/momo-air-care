import type { Metadata } from 'next';
import { Deal179Page } from '@/components/Deal179Page';
import { DEAL179 } from '@/lib/deal179';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: DEAL179.metaTitle,
  description: DEAL179.metaDescription,
  alternates: { canonical: '/179' },
  openGraph: {
    title: `${DEAL179.metaTitle} | MOMO Air Care`,
    description: DEAL179.metaDescription,
    url: `${SITE.url}/179`,
    images: [{ url: '/service-airduct.jpg' }],
  },
};

export default function Page() {
  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: '$179 Whole Home Air Duct Cleaning',
    price: '179',
    priceCurrency: 'USD',
    url: `${SITE.url}/179`,
    description:
      'Whole-home air duct cleaning: every supply and return duct, rotary brush through the full length of each line, before/after photos of every duct.',
    offeredBy: { '@id': `${SITE.url}/#business` },
    itemOffered: {
      '@type': 'Service',
      name: 'Air Duct Cleaning',
      provider: { '@id': `${SITE.url}/#business` },
      areaServed: SITE.cities.map((c) => ({ '@type': 'City', name: c })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DEAL179.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: '$179 Whole Home Duct Cleaning', item: `${SITE.url}/179` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Deal179Page />
    </>
  );
}
