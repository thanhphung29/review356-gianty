import { sendGAEvent } from '@next/third-parties/google';

/**
 * Send a GA4 event through @next/third-parties (pushes to dataLayer for gtag.js,
 * which <GoogleAnalytics> in the root layout loads). No-op when GA is not configured.
 */
export function track(name: string, params?: Record<string, string>) {
  if (typeof window === 'undefined' || !process.env.NEXT_PUBLIC_GA_ID) return;
  // the site's Japanese locale is `jp` (URL /jp); report it as the language code `ja`
  sendGAEvent('event', name, params?.tool_language === 'jp' ? { ...params, tool_language: 'ja' } : (params ?? {}));
}
