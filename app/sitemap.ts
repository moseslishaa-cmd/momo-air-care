import type { MetadataRoute } from 'next';
import { SERVICES_CONTENT } from '@/lib/services';
import { CITIES_CONTENT } from '@/lib/cities';
import { GUIDES_CONTENT } from '@/lib/guides';
import { CITY_SERVICES_CONTENT } from '@/lib/cityServices';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/service-areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES_CONTENT.map((s) => ({
    url: `${SITE.url}/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/guides`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 },
    ...GUIDES_CONTENT.map((g) => ({
      url: `${SITE.url}/guides/${g.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  const comboPages: MetadataRoute.Sitemap = CITY_SERVICES_CONTENT.map((p) => ({
    url: `${SITE.url}/service-areas/${p.city}/${p.service}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const cityPages: MetadataRoute.Sitemap = CITIES_CONTENT.map((c) => ({
    url: `${SITE.url}/service-areas/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages, ...cityPages, ...comboPages, ...guidePages];
}
