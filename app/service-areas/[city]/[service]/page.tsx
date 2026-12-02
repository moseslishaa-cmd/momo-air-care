import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CityServicePage } from '@/components/CityServicePage';
import { CITY_SERVICES_CONTENT, getCityService, getCombosForCity } from '@/lib/cityServices';
import { getCity } from '@/lib/cities';
import { getService } from '@/lib/services';
import { SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_SERVICES_CONTENT.map((p) => ({ city: p.city, service: p.service }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ city: string; service: string }> },
): Promise<Metadata> {
  const { city, service } = await params;
  const combo = getCityService(city, service);
  const c = getCity(city);
  if (!combo || !c) return {};
  return {
    title: combo.metaTitle,
    description: combo.metaDescription,
    alternates: { canonical: `/service-areas/${city}/${service}` },
    openGraph: {
      title: `${combo.metaTitle} | MOMO Air Care`,
      description: combo.metaDescription,
      url: `${SITE.url}/service-areas/${city}/${service}`,
      images: [{ url: c.heroImg }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ city: string; service: string }> }) {
  const { city, service } = await params;
  const combo = getCityService(city, service);
  const c = getCity(city);
  const svc = getService(service);
  if (!combo || !c || !svc) notFound();

  const siblings = getCombosForCity(city)
    .filter((p) => p.service !== combo.service)
    .map((p) => {
      const s = getService(p.service);
      return { href: `/service-areas/${p.city}/${p.service}`, label: `${s?.nav ?? p.service} in ${c.name}` };
    });

  const url = `${SITE.url}/service-areas/${city}/${service}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${svc.nav} in ${c.name}, NJ`,
    description: combo.metaDescription,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: { '@type': 'City', name: c.name },
    url,
    ...(service === 'air-duct-cleaning'
      ? { offers: { '@type': 'Offer', price: '179', priceCurrency: 'USD', description: 'Whole-home air duct cleaning: every duct, rotary brush full length, before/after photos of each duct.' } }
      : service === 'dryer-vent-cleaning'
        ? { offers: { '@type': 'Offer', price: '98', priceCurrency: 'USD', description: 'Full-line dryer vent cleaning.' } }
        : {}),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: combo.faqs.map((f) => ({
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
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${SITE.url}/service-areas` },
      { '@type': 'ListItem', position: 3, name: c.name, item: `${SITE.url}/service-areas/${city}` },
      { '@type': 'ListItem', position: 4, name: svc.nav, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <CityServicePage combo={combo} city={c} svc={svc} siblings={siblings} />
    </>
  );
}
