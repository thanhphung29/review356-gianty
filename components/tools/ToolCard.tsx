import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { TOOLS } from '@/lib/tools';
import KindLabel from './KindLabel';
import StarText from './StarText';
import ToolIcon, { KIND_COLOR } from './ToolIcon';

type Tool = (typeof TOOLS)[number];

/**
 * Card linking to /tools/<slug>: pin icon + title on one row (vertically centred), summary,
 * then a footer with the kind label and "view details". `compact` (the "more tools" list) shows the pin icon + title only.
 */
export default function ToolCard({ tool, compact = false }: { tool: Tool; compact?: boolean }) {
  const t = useTranslations('tools');
  if (compact) {
    return (
      <Link
        href={`/tools/${tool.slug}`}
        prefetch
        className="tw:flex tw:h-full tw:items-center tw:gap-3 tw:rounded-2xl tw:border tw:border-[#0d464021] tw:bg-white tw:px-5 tw:py-4 tw:transition tw:duration-200 tw:hover:-translate-y-1 tw:hover:border-[#0d464040] tw:hover:shadow-[0_18px_44px_rgba(13,70,64,.11)]"
      >
        <ToolIcon tool={tool} size="sm" />
        <span className="tw:min-w-0 tw:text-[14px] tw:font-bold tw:leading-snug tw:text-[#17231f] tw:[overflow-wrap:anywhere]">{t(`items.${tool.slug}.title`)}</span>
      </Link>
    );
  }
  return (
    <Link
      href={`/tools/${tool.slug}`}
        prefetch
      className="tw:group tw:flex tw:h-full tw:flex-col tw:gap-4 tw:rounded-2xl tw:border tw:border-[#0d464021] tw:bg-white tw:p-6 tw:transition tw:duration-200 tw:hover:-translate-y-1 tw:hover:border-[#0d464040] tw:hover:shadow-[0_18px_44px_rgba(13,70,64,.11)]"
    >
      <div className="tw:flex tw:items-center tw:gap-4">
        <ToolIcon tool={tool} />
        <h3 className="tw:m-0 tw:text-[18px] tw:font-bold tw:leading-snug tw:text-[#17231f]">{t(`items.${tool.slug}.title`)}</h3>
      </div>
      <p className="tw:m-0 tw:flex-1 tw:text-[14px] tw:leading-relaxed tw:text-[#66736f]"><StarText text={t(`items.${tool.slug}.summary`)} /></p>
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:border-t tw:border-[#0d464014] tw:pt-4">
        <KindLabel kind={tool.kind} />
        <span className="tw:inline-flex tw:items-center tw:gap-1.5 tw:text-[13px] tw:font-bold" style={{ color: KIND_COLOR[tool.kind] }}>
          {t('open')}
          <FontAwesomeIcon icon={faArrowRight} className="tw:text-[11px] tw:transition-transform tw:group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
