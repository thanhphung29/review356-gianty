'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from '@/i18n/navigation';

/**
 * Scroll to the top when navigating to another page.
 *
 * Next.js scrolls the new segment's first element into view, but it skips the sticky header,
 * so arriving on /tools from a scrolled home page left the page ~140px down (on <main>).
 * - Back/forward (popstate) is left alone so the browser/Next restore the previous position.
 * - The pathname comes from next-intl (without the locale), so a language switch doesn't jump.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const fromHistory = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => (fromHistory.current = true);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      // First render of this layout: arriving from another layout (e.g. the home page).
      if (!fromHistory.current && !location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (fromHistory.current) fromHistory.current = false;
    else if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
