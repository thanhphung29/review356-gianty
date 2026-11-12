'use client';

import { useTranslations } from 'next-intl';
import HomeLink from '@/components/ui/HomeLink';
import { track } from '@/lib/analytics';

/**
 * "Want Review365 to do it?" box at the end of each tool page → home #contact.
 * The button is the same coral "Free diagnosis" CTA as the header (.button + .cta-wave: teal wave on hover),
 * so the box is light (soft teal → white, teal border/glow, the site's --teal-soft) to let that button stand out.
 */
export default function ToolsCta() {
  const t = useTranslations('tools.cta');
  const tHeader = useTranslations('header');
  return (
    <div className="tw:relative tw:isolate tw:flex tw:flex-col tw:items-start tw:gap-6 tw:overflow-hidden tw:rounded-3xl tw:border tw:border-[#0d464021] tw:bg-[linear-gradient(135deg,#e5f0ec_0%,#f2f8f5_45%,#ffffff_100%)] tw:p-6 tw:shadow-[0_20px_55px_rgba(13,70,64,.08)] tw:sm:p-8 tw:md:flex-row tw:md:items-center tw:md:justify-between tw:md:gap-10 tw:md:px-10">
      {/* soft decorative circle, like the home page contact card */}
      <span aria-hidden="true" className="tw:absolute tw:-bottom-24 tw:-left-16 tw:-z-10 tw:h-64 tw:w-64 tw:rounded-full tw:bg-[#0d464012]" />
      <div className="tw:min-w-0">
        <h2 className="tw:m-0 tw:text-[24px] tw:font-extrabold tw:leading-tight tw:tracking-[-0.02em] tw:text-[#17231f]">{t('title')}</h2>
        <p className="tw:mt-2 tw:mb-0 tw:max-w-[560px] tw:text-[15px] tw:leading-relaxed tw:text-[#52615c]">{t('text')}</p>
      </div>
      {/* Same label, colours and hover wave as the header CTA, in the regular .button size (52px, 15px). */}
      <HomeLink
        hash="contact"
        className="button cta-wave tw:w-full tw:shrink-0 tw:whitespace-normal tw:text-center tw:md:w-auto"
        onClick={() => track('cta_click', { cta_location: 'tools' })}
      >
        {tHeader('cta')}
      </HomeLink>
    </div>
  );
}
