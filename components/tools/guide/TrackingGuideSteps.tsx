'use client';

import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { useTranslations } from 'next-intl';
import { ReviewLinkFields, WebsiteLinkFields, useTrackingLink } from '@/components/tools/TrackingLinkBuilder';
import GuideSteps from './GuideSteps';
import { QrSketch, Zone } from './previews';

/** Steps: 1 build the link → Website button, 2 add it → where to paste it, 3 numbers → Analytics, 4 review link → QR code. */
const ZONES = [['web'], ['path', 'web'], ['ga'], ['qr']] as const;

const CARD = 'tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-white tw:p-4';
const PILL = 'tw:rounded-full tw:border tw:border-solid tw:border-[#d0d5dd] tw:px-3.5 tw:py-1.5 tw:text-[13px] tw:font-semibold tw:text-[#0d4640]';

/** Tracking link guide: the link builders live in steps 1 and 4; where each link is used is illustrated on the right. */
export default function TrackingGuideSteps({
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
  const t = useTranslations(ns);
  const state = useTrackingLink();
  const path = t.raw('preview.path') as string[];
  const actions = t.raw('preview.actions') as { label: string; web?: boolean }[];

  return (
    <GuideSteps
      ns={ns}
      location={location}
      layout={layout}
      icons={icons}
      zones={ZONES}
      sideIllustration
      formChanged={(i) => (i === 0 ? state.websiteChanged : i === 3 ? state.reviewChanged : undefined)}
      extra={(i) => (i === 0 ? <WebsiteLinkFields state={state} /> : i === 3 ? <ReviewLinkFields state={state} /> : null)}
      side={(on) => (
        <div className="tw:flex tw:flex-col tw:gap-3" aria-hidden="true">
          {/* The profile on Google Maps */}
          <div className={`${CARD} tw:flex tw:flex-col tw:gap-3 tw:rounded-2xl`}>
            <Zone on={on('path')} className="tw:self-start tw:rounded-lg tw:px-1.5 tw:py-1 tw:text-[12px] tw:text-[#475467]">
              {path.slice(0, -1).map((p) => `${p} › `)}
              <b className="tw:text-[#101828]">{path[path.length - 1]}</b>
            </Zone>
            <div className="tw:text-[20px] tw:font-bold tw:text-[#101828]">{t('preview.name')}</div>
            <div className="tw:flex tw:flex-wrap tw:gap-2">
              {actions.map((a) => (
                <Zone key={a.label} on={!!a.web && on('web')} className={PILL}>
                  {a.label}
                </Zone>
              ))}
            </div>
          </div>

          <div className="tw:grid tw:gap-3 tw:sm:grid-cols-2">
            <Zone on={on('ga')} className={`${CARD} tw:flex tw:min-w-0 tw:flex-col tw:gap-2.5 tw:rounded-2xl`}>
              <span className="tw:text-[12px] tw:text-[#475467]">{t('preview.ga.title')}</span>
              <div className="tw:flex tw:flex-col tw:gap-1.5 tw:text-[13px]">
                <div className="tw:flex tw:justify-between tw:gap-2 tw:border-0 tw:border-b tw:border-solid tw:border-[#eaecf0] tw:pb-1.5 tw:text-[#475467]">
                  <span>{t('preview.ga.source')}</span>
                  <span>{t('preview.ga.sessions')}</span>
                </div>
                <div className="tw:flex tw:justify-between tw:gap-2 tw:rounded-md tw:bg-[#fdf3df] tw:px-1.5 tw:py-1 tw:font-semibold tw:text-[#101828]">
                  {/* the campaign typed in step 1 */}
                  <span className="tw:min-w-0 tw:[overflow-wrap:anywhere]">google / organic · {state.campaign.trim() || 'gbp'}</span>
                  <span className="tw:shrink-0">{t('preview.ga.value')}</span>
                </div>
              </div>
            </Zone>

            <Zone on={on('qr')} className={`${CARD} tw:flex tw:min-w-0 tw:flex-col tw:items-start tw:gap-2.5 tw:rounded-2xl`}>
              <QrSketch />
              <span className="tw:text-[14px] tw:font-bold tw:text-[#101828]">{t('preview.qr.title')}</span>
              <span className="tw:text-[13px] tw:leading-normal tw:text-[#475467]">{t('preview.qr.text')}</span>
            </Zone>
          </div>
        </div>
      )}
    />
  );
}
