import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { localeUrl } from '@/lib/seo';
import { TOOL_SLUGS } from '@/lib/tools';
import type { Locale } from '@/i18n/routing';

const LOCALES: Locale[] = ['vi', 'en', 'jp'];

/** One entry per page and locale, each listing its vi/en/ja alternates. */
function entries(path: string, priority: number, lastModified: string): MetadataRoute.Sitemap {
  const url = (l: Locale) => (path ? localeUrl(l, path) : l === 'vi' ? `${env.siteUrl}/` : localeUrl(l));
  const languages = { vi: url('vi'), en: url('en'), ja: url('jp'), 'x-default': url('vi') };
  return LOCALES.map((l) => ({
    url: url(l),
    priority: l === 'vi' ? priority : Math.round(priority * 0.8 * 10) / 10,
    lastModified,
    changeFrequency: 'weekly' as const,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entries('', 1, '2026-08-04'),
    ...entries('/tools', 0.8, '2026-11-12'),
    ...TOOL_SLUGS.flatMap((slug) => entries(`/tools/${slug}`, 0.6, '2026-11-12')),
  ];
}
