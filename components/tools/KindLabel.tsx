import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';
import { useTranslations } from 'next-intl';
import type { ToolKind } from '@/lib/tools';

const STYLE: Record<ToolKind, { icon: typeof faBookOpen; className: string }> = {
  guide: { icon: faBookOpen, className: 'tw:bg-[#e5f0ec] tw:text-[#0d4640]' },
  tool: { icon: faScrewdriverWrench, className: 'tw:bg-[#fdece8] tw:text-[#cf4934]' },
};

/** "Hướng dẫn" / "Công cụ" label: small tinted tag with an icon, same colour as the pin. */
export default function KindLabel({ kind }: { kind: ToolKind }) {
  const t = useTranslations('tools.badge');
  const s = STYLE[kind];
  return (
    <span className={`tw:inline-flex tw:w-fit tw:items-center tw:gap-1.5 tw:rounded-md tw:px-2 tw:py-1 tw:text-[12px] tw:font-semibold tw:leading-none ${s.className}`}>
      <FontAwesomeIcon icon={s.icon} className="tw:text-[11px]" aria-hidden="true" />
      {t(kind)}
    </span>
  );
}
