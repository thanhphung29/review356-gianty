import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { alternates } from '@/lib/seo';
import { TOOLS } from '@/lib/tools';
import ToolCard from '@/components/tools/ToolCard';
import { PAGE_TITLE, PAGE_TITLE_MARGIN } from '@/components/tools/styles';

type Props = PageProps<'/[locale]/tools'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tools.meta' });
  return { title: t('title'), description: t('description'), alternates: alternates(locale as Locale, '/tools'), openGraph: { title: t('title'), description: t('description') } };
}

export default async function ToolsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tools');
  return (
    <>
      <header className="tw:mx-auto tw:mb-12 tw:text-center">
        <span className="kicker">{t('kicker')}</span>
        <h1 className={PAGE_TITLE} style={PAGE_TITLE_MARGIN}>{t('title')}</h1>
        <p className="tw:m-0 tw:text-[17px] tw:leading-[1.7] tw:text-[#66736f]">{t('subtitle')}</p>
      </header>
      <ul className="tw:m-0 tw:grid tw:list-none tw:gap-5 tw:p-0 tw:sm:grid-cols-2 tw:lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <li key={tool.slug}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>
    </>
  );
}
