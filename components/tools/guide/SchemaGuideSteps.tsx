'use client';

import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { SchemaFields, useSchema, useSchemaSample } from '@/components/tools/SchemaGenerator';
import { CopyButton } from '@/components/tools/ui';
import GuideSteps from './GuideSteps';
import { Zone } from './previews';

const RICH_RESULTS_TEST = 'https://search.google.com/test/rich-results';
const MONO = { fontFamily: 'var(--font-ibm-plex-mono), monospace' } as const;
/** Steps: 1 fill in → code, 2 copy → copy button, 3 paste → <head>, 4 test → Rich Results Test. */
const ZONES = [['code'], ['copy'], ['head'], ['test']] as const;

/** Schema LocalBusiness guide: the form lives in step 1, the JSON-LD (updated live) on the right. */
export default function SchemaGuideSteps({ ns, location }: { ns: string; location: string }) {
  const t = useTranslations(ns);
  const ts = useTranslations('tools.schema');
  const ta = useTranslations('tools.guide.appendix');
  const state = useSchema();
  const sample = useSchemaSample();
  const title = state.f.name.trim() || ts('examples.name');

  return (
    <GuideSteps
      ns={ns}
      location={location}
      zones={ZONES}
      extra={(i) => (i === 0 ? <SchemaFields state={state} /> : null)}
      side={(on) => (
        <>
          <Zone on={on('code')} className="tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl">
            <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
              <span className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">{ts('result')}</span>
              <Zone on={on('copy')} className="tw:rounded-full">
                <CopyButton text={state.filled ? state.code : ''} />
              </Zone>
            </div>
            {/* Same height before and after typing: the sample business is shown dimmed until a field is filled. */}
            <pre className="code-scroll tw:m-0 tw:max-h-[440px] tw:overflow-auto tw:rounded-xl tw:bg-[#0f2a27] tw:p-4 tw:text-[12.5px] tw:leading-relaxed tw:text-[#e5f0ec]">
              <code className={state.filled ? undefined : 'tw:select-none tw:text-[#e5f0ec73]'} style={MONO}>
                {state.filled ? state.code : sample}
              </code>
            </pre>
          </Zone>

          <Zone
            on={on('head')}
            className="tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-white tw:px-3.5 tw:py-3 tw:text-[13px] tw:leading-[1.7] tw:text-[#475467]"
            style={MONO}
          >
            <div>&lt;head&gt;</div>
            <div className="tw:truncate tw:pl-4">&lt;title&gt;{title}&lt;/title&gt;</div>
            <div className="tw:pl-4">
              <span className="tw:rounded tw:bg-[#fdf3df] tw:px-1 tw:py-px tw:font-semibold tw:text-[#101828]">
                &lt;script type=&quot;application/ld+json&quot;&gt;…&lt;/script&gt;
              </span>
            </div>
            <div>&lt;/head&gt;</div>
          </Zone>

          <Zone on={on('test')} className="tw:self-start tw:rounded-full">
            <a
              href={RICH_RESULTS_TEST}
              target="_blank"
              rel="noopener noreferrer"
              className="tw:group tw:inline-flex tw:items-center tw:gap-2 tw:rounded-full tw:border tw:border-solid tw:border-[#b5d3c9] tw:bg-white tw:px-4 tw:py-2.5 tw:transition-colors tw:hover:border-[#0d4640]"
            >
              <FontAwesomeIcon icon={faUpRightFromSquare} className="tw:text-[12px] tw:text-[#0d4640]" aria-hidden="true" />
              <span className="tw:text-[14px] tw:font-semibold tw:text-[#0d4640]">{t('testLink')}</span>
              <span className="tw:sr-only"> {ta('newTab')}</span>
            </a>
          </Zone>
        </>
      )}
    />
  );
}
