/**
 * "Công cụ" (tools) section: Google Maps how-to guides and small interactive tools.
 * Texts live in messages/*.json under `tools.items.<slug>`; this file holds what is not translated
 * (Font Awesome icon, kind, official Google links).
 * Every Google URL here was checked to load the expected page (2026-11).
 */
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faCalculator,
  faCode,
  faKey,
  faLink,
  faLocationDot,
  faMapLocationDot,
  faScaleBalanced,
  faShieldHalved,
  faStore,
} from '@fortawesome/free-solid-svg-icons';

export type ToolKind = 'guide' | 'tool';

/** Profile journey stages (header "Công cụ" submenu); same order as TOOLS. Stage names: tools.guide.journey.stages.<key>. */
export const JOURNEY = [
  { key: 'start', color: '#0d4640', slugs: ['create-business-profile', 'get-owner-access'] },
  { key: 'optimize', color: '#145b53', slugs: ['local-business-schema', 'map-embed', 'tracking-link'] },
  { key: 'reviews', color: '#e3a73c', slugs: ['review-calculator'] },
  { key: 'troubleshoot', color: '#e55942', slugs: ['change-address', 'appeal', 'google-policies'] },
] as const satisfies readonly { key: string; color: string; slugs: readonly ToolSlug[] }[];

/** Order = order of the cards on /tools; same as the journey stages above. */
export const TOOLS = [
  { slug: 'create-business-profile', kind: 'guide', icon: faStore, links: { add: 'https://support.google.com/business/answer/2911778', verify: 'https://support.google.com/business/answer/7107242', guidelines: 'https://support.google.com/business/answer/3038177' } },
  { slug: 'get-owner-access', kind: 'guide', icon: faKey, links: { request: 'https://support.google.com/business/answer/4566671', add: 'https://support.google.com/business/answer/2911778' } },
  { slug: 'local-business-schema', kind: 'tool', icon: faCode, links: { docs: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' } },
  { slug: 'map-embed', kind: 'tool', icon: faMapLocationDot, links: { embedApi: 'https://developers.google.com/maps/documentation/embed/get-started' } },
  { slug: 'tracking-link', kind: 'tool', icon: faLink, links: { utm: 'https://support.google.com/analytics/answer/10917952', placeId: 'https://developers.google.com/maps/documentation/places/web-service/place-id' } },
  { slug: 'review-calculator', kind: 'tool', icon: faCalculator, links: { score: 'https://support.google.com/business/answer/4801187', ranking: 'https://support.google.com/business/answer/7091', ugc: 'https://support.google.com/contributionpolicy/answer/7400114' } },
  { slug: 'change-address', kind: 'guide', icon: faLocationDot, links: { edit: 'https://support.google.com/business/answer/3039617', verify: 'https://support.google.com/business/answer/7107242' } },
  { slug: 'appeal', kind: 'guide', icon: faScaleBalanced, links: { suspended: 'https://support.google.com/business/answer/4569145', reviews: 'https://support.google.com/business/workflow/9945796', guidelines: 'https://support.google.com/business/answer/3038177' } },
  { slug: 'google-policies', kind: 'guide', icon: faShieldHalved, links: { guidelines: 'https://support.google.com/business/answer/3038177', ugc: 'https://support.google.com/contributionpolicy/answer/7400114', edit: 'https://support.google.com/business/answer/3039617' } },
] as const satisfies readonly { slug: string; kind: ToolKind; icon: IconDefinition; links: Record<string, string> }[];

export type ToolSlug = (typeof TOOLS)[number]['slug'];
export const TOOL_SLUGS = TOOLS.map((t) => t.slug);
export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);

/** Google help pages accept ?hl= for the UI language (vi / en / ja). */
export function localizedHelpUrl(url: string, hl: string) {
  if (!url.startsWith('https://support.google.com/')) return url;
  return `${url}${url.includes('?') ? '&' : '?'}hl=${hl}`;
}
