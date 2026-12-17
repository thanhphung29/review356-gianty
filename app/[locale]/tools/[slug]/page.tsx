import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { htmlLang, type Locale } from '@/i18n/routing';
import { alternates } from '@/lib/seo';
import { TOOL_SLUGS, getTool } from '@/lib/tools';
import GuidePage from '@/components/tools/guide/GuidePage';

type Props = PageProps<'/[locale]/tools/[slug]'>;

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
  return <GuidePage slug={tool.slug} hl={htmlLang[locale as Locale]} />;
}
