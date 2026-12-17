'use client';

import { useTranslations } from 'next-intl';
import HomeLink from '@/components/ui/HomeLink';
import { track } from '@/lib/analytics';

/** The header's coral "Free diagnosis" CTA (teal wave on hover) → home #contact. */
export default function ToolsCtaButton({ location }: { location: string }) {
  const tHeader = useTranslations('header');
  return (
    <HomeLink
      hash="contact"
      className="button cta-wave tw:w-full tw:shrink-0 tw:whitespace-normal tw:text-center tw:md:w-auto"
      onClick={() => track('cta_click', { cta_location: location })}
    >
      {tHeader('cta')}
    </HomeLink>
  );
}
