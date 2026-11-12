import type React from 'react';
import { Be_Vietnam_Pro, IBM_Plex_Mono, Inter } from 'next/font/google';

/*
 * Google Fonts via next/font: downloaded at build time and self-hosted with the app
 * (no request to fonts.googleapis.com) and preloaded.
 * Each font exposes a CSS variable used by the site CSS and inline styles.
 * Options must be literals: next/font analyses these calls at build time.
 */

export const beVietnamPro = Be_Vietnam_Pro({
  weight: ['500', '600', '700', '800'],
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-be-vietnam-pro',
});

export const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-inter',
});

export const ibmPlexMono = IBM_Plex_Mono({
  weight: ['500', '600'],
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  display: 'swap',
  adjustFontFallback: false,
  variable: '--font-ibm-plex-mono',
});

/** Put on <html> so every element can use the font variables. */
export const fontVariables = [beVietnamPro.variable, inter.variable, ibmPlexMono.variable].join(' ');

/**
 * next/font appends a size-adjusted "<Font> Fallback" (local Arial) to each variable. The legacy site had no
 * such face, so glyphs missing from a font (e.g. "→" in IBM Plex Mono) fell through to the next family in
 * the CSS (monospace / Segoe UI / sans-serif). Turbopack still emits the fallback with adjustFontFallback:false,
 * so re-declare the variables on <html> with the primary family only to keep the legacy fallback chain.
 */
const primary = (f: { style: { fontFamily: string } }) => f.style.fontFamily.split(',')[0].trim();
export const fontFamilyStyle = {
  '--font-be-vietnam-pro': primary(beVietnamPro),
  '--font-inter': primary(inter),
  '--font-ibm-plex-mono': primary(ibmPlexMono),
} as React.CSSProperties;
