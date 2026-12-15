import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { htmlLang, type Locale } from '@/i18n/routing';
import { alternates } from '@/lib/seo';
import { TOOL_SLUGS, TOOLS, getTool, localizedHelpUrl, type ToolSlug } from '@/lib/tools';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons';
import ToolCard from '@/components/tools/ToolCard';
import StepList from '@/components/tools/StepList';
import StarText from '@/components/tools/StarText';
import { PAGE_TITLE } from '@/components/tools/styles';
import ToolsCta from '@/components/tools/ToolsCta';
import ReviewCalculator from '@/components/tools/ReviewCalculator';
import TrackingLinkBuilder from '@/components/tools/TrackingLinkBuilder';
import GuidePage, { GUIDES } from '@/components/tools/guide/GuidePage';

type Props = PageProps<'/[locale]/tools/[slug]'>;
type Step = { title: string; text: string };

const WIDGETS: Partial<Record<ToolSlug, () => React.ReactNode>> = {
  'review-calculator': () => <ReviewCalculator />,
  'tracking-link': () => <TrackingLinkBuilder />,
};

export function generateStaticParams() {
  return TOOL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!getTool(slug)) return {};
  const t = await getTranslations({ locale, namespace: `tools.items.${slug}` });
  const title = `${t('title')} — Review365`;
  return { title, description: t('summary'), alternates: alternates(locale as Locale, `/tools/${slug}`), openGraph: { title, description: t('summary') } };
}

const sectionTitle = 'tw:mt-0 tw:mb-5 tw:text-[22px] tw:font-extrabold tw:tracking-[-0.02em] tw:text-[#17231f]';

/** Placeholder with roughly the header's footprint, shown only until the slug-dependent content streams in. */
function ToolDetailSkeleton() {
  return (
    <div className="tw:flex tw:animate-pulse tw:flex-col tw:items-center tw:gap-5" aria-hidden="true">
      <div className="tw:mb-2 tw:h-4 tw:w-28 tw:self-start tw:rounded tw:bg-[#0d464014]" />
      <div className="tw:h-12 tw:w-full tw:max-w-[640px] tw:rounded-xl tw:bg-[#0d46401a]" />
      <div className="tw:h-5 tw:w-full tw:max-w-[760px] tw:rounded tw:bg-[#0d464012]" />
      <div className="tw:mt-12 tw:h-[420px] tw:w-full tw:rounded-3xl tw:bg-[#0d46400d]" />
    </div>
  );
}

/*
 * Instant navigation (cacheComponents + partialPrefetching): reading `params` outside <Suspense> keeps
 * Next.js from building an instant shell for client navigations ("URL data outside of Suspense").
 * The page itself stays static; everything that needs the slug lives in <ToolDetail> inside <Suspense>.
 * Slugs from generateStaticParams are still fully prerendered at build time.
 */
export default function ToolPage({ params }: Props) {
  return (
    <Suspense fallback={<ToolDetailSkeleton />}>
      <ToolDetail params={params} />
    </Suspense>
  );
}

async function ToolDetail({ params }: { params: Props['params'] }) {
  const { locale, slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  setRequestLocale(locale);
  // Guide layout (designs "Tao tai khoan GBP", "Lay quyen chu so huu"): AI assistant, interactive steps, common mistakes…
  if (GUIDES[tool.slug]) return <GuidePage slug={tool.slug} hl={htmlLang[locale as Locale]} />;
  const t = await getTranslations('tools');
  const item = `items.${tool.slug}` as const;
  const steps = t.raw(`${item}.steps`) as Step[];
  const tips = t.raw(`${item}.tips`) as string[];
  const Widget = WIDGETS[tool.slug];
  const hl = htmlLang[locale as Locale];

  return (
    <article className="tw:flex tw:flex-col tw:gap-12">
      <div>
        <nav className="tw:mb-6 tw:text-[14px] tw:text-[#66736f]">
          <Link href="/tools" className="tw:font-semibold tw:text-[#0d4640] tw:hover:underline">
            ← {t('back')}
          </Link>
        </nav>
        <header className="tw:mb-6 tw:text-center">
          <h1 className={PAGE_TITLE} style={{ margin: '0 0 18px' }}>
            {t(`${item}.title`)}
          </h1>
          <p className="tw:m-0 tw:text-[17px] tw:leading-[1.7] tw:text-[#66736f]">
            <StarText text={t(`${item}.summary`)} />
          </p>
        </header>
      </div>

      {Widget && (
        <section className="tw:rounded-3xl tw:border tw:border-[#0d464021] tw:bg-white tw:p-6 tw:shadow-[0_20px_55px_rgba(13,70,64,.08)] tw:md:p-8">
          <h2 className={sectionTitle}>{t('toolTitle')}</h2>
          {Widget()}
        </section>
      )}

      <div>
        {/* Heading above the grid so step 1 and the "tips" box start on the same line. */}
        <h2 className={sectionTitle}>{t('stepsTitle')}</h2>
        <div className="tw:grid tw:items-start tw:gap-10 tw:lg:grid-cols-[1.6fr_1fr]">
          <StepList steps={steps} />

        <aside className="tw:flex tw:flex-col tw:gap-6">
          <section className="tw:rounded-2xl tw:border tw:border-[#e3a73c55] tw:bg-[#fff8ea] tw:p-6">
            <h2 className="tw:mt-0 tw:mb-3 tw:flex tw:items-center tw:gap-2 tw:text-[17px] tw:font-extrabold tw:text-[#17231f]">
              <FontAwesomeIcon icon={faLightbulb} className="tw:text-[#c68b22]" aria-hidden="true" />
              {t('tipsTitle')}
            </h2>
            <ul className="tw:m-0 tw:flex tw:flex-col tw:gap-2.5 tw:pl-5 tw:text-[14px] tw:leading-relaxed tw:text-[#52615c] tw:[overflow-wrap:anywhere]">
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
          <section className="tw:rounded-2xl tw:border tw:border-[#0d46401a] tw:bg-white tw:p-6">
            <h2 className="tw:mt-0 tw:mb-3 tw:text-[17px] tw:font-extrabold tw:text-[#17231f]">{t('linksTitle')}</h2>
            <ul className="tw:m-0 tw:flex tw:list-disc tw:flex-col tw:gap-2.5 tw:pl-5 tw:text-[14px] tw:leading-relaxed tw:marker:text-[#0d4640]">
              {Object.entries(tool.links).map(([key, url]) => (
                <li key={key}>
                  <a
                    href={localizedHelpUrl(url, hl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tw:group"
                  >
                    {/* colour on the span: the legacy rule a{color:inherit} is unlayered and beats utilities on <a> */}
                    <span className="tw:text-[#0d4640] tw:decoration-[#0d4640] tw:underline-offset-4 tw:group-hover:underline tw:group-focus-visible:underline">{t(`${item}.links.${key}`)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
        </div>
      </div>

      <ToolsCta />

      <section>
        <h2 className={sectionTitle}>{t('moreTitle')}</h2>
        <ul className="tw:m-0 tw:grid tw:list-none tw:gap-4 tw:p-0 tw:sm:grid-cols-2 tw:lg:grid-cols-4">
          {TOOLS.filter((x) => x.slug !== tool.slug)
            .slice(0, 4)
            .map((x) => (
              <li key={x.slug}>
                <ToolCard tool={x} compact />
              </li>
            ))}
        </ul>
      </section>
    </article>
  );
}
