import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { env } from '@/lib/env';

/** URL of `path` (e.g. "/tools") in a locale: vi has no prefix, en → /en, jp → /jp. */
export const localeUrl = (locale: Locale, path = '') =>
  `${env.siteUrl}${locale === routing.defaultLocale ? '' : `/${locale}`}${path}` || `${env.siteUrl}/`;

/** canonical + hreflang alternates for a page that exists in every locale. */
export function alternates(locale: Locale, path: string): Metadata['alternates'] {
  return {
    canonical: localeUrl(locale, path),
    languages: { vi: localeUrl('vi', path), en: localeUrl('en', path), ja: localeUrl('jp', path), 'x-default': localeUrl('vi', path) },
  };
}
