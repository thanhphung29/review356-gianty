'use client';

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { useTranslations } from 'next-intl';
import { SchemaFields, useSchema, useSchemaSample } from '@/components/tools/SchemaGenerator';
import { CopyButton } from '@/components/tools/ui';
import GuideSteps from './GuideSteps';
import { Zone } from './previews';

const RICH_RESULTS_TEST = 'https://search.google.com/test/rich-results';
const MONO = { fontFamily: 'var(--font-ibm-plex-mono), monospace' } as const;
/** Steps: 1 fill in → code, 2 copy → copy button, 3 paste → the code, 4 test → the code (the Rich Results Test link is in the step). */
const ZONES = [['code'], ['copy'], ['code'], ['code']] as const;

/** Schema LocalBusiness guide: the form lives in step 1, the JSON-LD (updated live) on the right. */
export default function SchemaGuideSteps({
  ns,
  location,
  layout,
  icons,
}: {
  ns: string;
  location: string;
  layout?: 'accordion' | 'rows';
  icons?: IconDefinition[];
}) {
  const ts = useTranslations('tools.schema');
  const state = useSchema();
  const sample = useSchemaSample();

  return (
    <GuideSteps
      ns={ns}
      location={location}
      layout={layout}
      icons={icons}
      hideSideLabel
      zones={ZONES}
      formChanged={(i) => (i === 0 ? state.changed : undefined)}
      extra={(i) => (i === 0 ? <SchemaFields state={state} /> : null)}
      // step 4: the test's name in the text links to it
      textLinks={{ 'Rich Results Test': RICH_RESULTS_TEST, 'リッチリザルト テスト': RICH_RESULTS_TEST }}
      side={(on) => (
        <>
          <Zone on={on('code')} className="tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl">
            <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
              <span className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">{ts('result')}</span>
              <Zone on={on('copy')} className="tw:rounded-full">
                <CopyButton text={state.filled ? state.code : ''} content="schema_code" />
              </Zone>
            </div>
            {/* Same height before and after typing: the sample business is shown dimmed until a field is filled. */}
            <pre className="code-scroll tw:m-0 tw:max-h-[440px] tw:overflow-auto tw:rounded-xl tw:bg-[#0f2a27] tw:p-4 tw:text-[12.5px] tw:leading-relaxed tw:text-[#e5f0ec]">
              <code className={state.filled ? undefined : 'tw:select-none tw:text-[#e5f0ec73]'} style={MONO}>
                {state.filled ? state.code : sample}
              </code>
            </pre>
          </Zone>
        </>
      )}
    />
  );
}
