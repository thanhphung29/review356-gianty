import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['vi', 'en', 'jp'],
  defaultLocale: 'vi',
  // vi -> "/", en -> "/en", jp -> "/jp"
  localePrefix: 'as-needed',
  // The legacy site never auto-redirected by Accept-Language; "/" is always Vietnamese.
  localeDetection: false,
  // hreflang is emitted via <link rel="alternate"> metadata (uses "ja" for the jp route).
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

/** BCP-47 tag for <html lang> and hreflang (legacy ja.html used lang="ja"). */
export const htmlLang: Record<Locale, string> = { vi: 'vi', en: 'en', jp: 'ja' };
export const ogLocale: Record<Locale, string> = { vi: 'vi_VN', en: 'en_US', jp: 'ja_JP' };
