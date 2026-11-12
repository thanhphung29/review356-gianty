/** Page title — same scale as the home page section headings (.section-heading h2). */
export const PAGE_TITLE = 'tw:text-[clamp(34px,4vw,52px)] tw:font-bold tw:leading-[1.12] tw:tracking-[-0.042em] tw:text-[#17231f]';

/**
 * Same spacing as the home page headings (kicker → title 17px, title → text 18px). Applied as an inline
 * style because the legacy rule `h1,h2,h3{margin-top:0}` is unlayered and beats Tailwind utilities.
 */
export const PAGE_TITLE_MARGIN = { margin: '17px 0 18px' } as const;
