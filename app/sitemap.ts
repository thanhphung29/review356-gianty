import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';

const languages = {
  vi: `${env.siteUrl}/`,
  en: `${env.siteUrl}/en`,
  ja: `${env.siteUrl}/jp`,
  'x-default': `${env.siteUrl}/`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    [`${env.siteUrl}/`, 1],
    [`${env.siteUrl}/en`, 0.8],
    [`${env.siteUrl}/jp`, 0.8],
  ].map(([url, priority]) => ({
    url: url as string,
    priority: priority as number,
    lastModified: '2026-08-04',
    changeFrequency: 'weekly' as const,
    alternates: { languages },
  }));
}
