/**
 * Environment config (replaces legacy switch-env.cjs):
 *  - .env.staging     -> `next dev`, `npm run build:staging` (loaded in next.config.ts)
 *  - .env.production  -> `next build` / `next start`
 *  - .env.local       -> local overrides, highest priority (e.g. Turnstile demo key)
 */
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://review365.vn',
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '',
  /** Base for POST {base}/contact and {base}/contactB */
  apiBase: process.env.NEXT_PUBLIC_API_BASE ?? '/api',
} as const;
