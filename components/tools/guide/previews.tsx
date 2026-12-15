'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';

/** Sample screens shown next to the steps; `on(zone)` says which parts light up for the active step. */
export type PreviewProps = { on: (zone: string) => boolean };

/** Gold ring around a highlighted part of a sample screen. */
export function Zone({ on, className = '', style, children }: { on: boolean; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      data-lit={on ? '' : undefined}
      className={`tw:transition-shadow tw:duration-300 ${className}`}
      style={{ ...style, boxShadow: on ? '0 0 0 3px #e3a73c, 0 0 0 7px #fbebcb' : '0 0 0 0 transparent' }}
    >
      {children}
    </div>
  );
}

const CARD = 'tw:flex tw:flex-col tw:rounded-[18px] tw:border tw:border-[#eaecf0] tw:bg-white tw:p-4 tw:shadow-[0_12px_32px_rgba(16,24,40,.08)]';

/** Google Maps profile (create-business-profile). */
function GbpPreview({ on }: PreviewProps) {
  const t = useTranslations('tools.gbp');
  const photos = t.raw('preview.photos') as string[];
  const actions = t.raw('preview.actions') as string[];
  return (
    <div className={`${CARD} tw:gap-3.5`} aria-hidden="true">
      <Zone on={on('photos')} className="tw:grid tw:grid-cols-[2fr_1fr_1fr] tw:gap-1.5 tw:rounded-xl">
        {photos.map((p, i) => (
          <div
            key={p}
            className={`tw:flex tw:h-[120px] tw:items-end tw:p-2 tw:text-[12px] tw:text-[#344054] ${['tw:rounded-l-[10px] tw:bg-[#d9e2ec]', 'tw:bg-[#e4e9f0]', 'tw:rounded-r-[10px] tw:bg-[#eceff4]'][i]}`}
          >
            {p}
          </div>
        ))}
      </Zone>

      <div className="tw:flex tw:flex-col tw:gap-1.5">
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-2.5">
          <Zone on={on('name')} className="tw:-ml-1.5 tw:rounded-lg tw:px-1.5 tw:py-0.5 tw:text-[22px] tw:font-bold tw:text-[#101828] tw:sm:text-[24px]">
            {t('preview.name')}
          </Zone>
          <Zone
            on={on('verify')}
            className="tw:inline-flex tw:items-center tw:gap-1 tw:rounded-full tw:bg-[#ecfdf3] tw:px-2.5 tw:py-1 tw:text-[12px] tw:font-semibold tw:text-[#067647]"
          >
            <FontAwesomeIcon icon={faCheck} />
            {t('preview.verified')}
          </Zone>
        </div>
        <Zone on={on('cat')} className="tw:-ml-1.5 tw:self-start tw:rounded-lg tw:px-1.5 tw:py-0.5 tw:text-[14px] tw:text-[#475467]">
          {t('preview.category')}
        </Zone>
      </div>

      <div className="tw:flex tw:flex-wrap tw:gap-2">
        {actions.map((a) => (
          <span key={a} className="tw:rounded-full tw:border tw:border-[#d0d5dd] tw:px-3.5 tw:py-1.5 tw:text-[13px] tw:font-semibold tw:text-[#0d4640]">
            {a}
          </span>
        ))}
      </div>

      <div className="tw:flex tw:flex-col tw:gap-1 tw:border-0 tw:border-t tw:border-solid tw:border-[#eaecf0] tw:pt-2.5 tw:text-[14px] tw:text-[#344054]">
        <Zone on={on('addr')} className="tw:flex tw:items-center tw:gap-3 tw:rounded-[10px] tw:p-1.5">
          <div className="tw:flex tw:h-[52px] tw:w-[72px] tw:flex-none tw:items-center tw:justify-center tw:rounded-lg tw:bg-[#e3eedd]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#d92d20" stroke="#fff" strokeWidth="1.5">
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
              <circle cx="12" cy="10" r="2.5" fill="#fff" />
            </svg>
          </div>
          <span>{t('preview.address')}</span>
        </Zone>
        <Zone on={on('hours')} className="tw:rounded-[10px] tw:p-1.5">
          <span className="tw:font-semibold tw:text-[#067647]">{t('preview.open')}</span> · {t('preview.closes')}
        </Zone>
        <Zone on={on('contact')} className="tw:flex tw:flex-col tw:gap-1 tw:rounded-[10px] tw:p-1.5">
          <span>{t('preview.phone')}</span>
          <span className="tw:text-[#0d4640]">{t('preview.website')}</span>
        </Zone>
        <Zone on={on('desc')} className="tw:rounded-[10px] tw:p-1.5 tw:leading-normal tw:text-[#475467]">
          {t('preview.desc')}
        </Zone>
      </div>
    </div>
  );
}

/** Business Profile "People and access" screen (get-owner-access). */
function OwnerPreview({ on }: PreviewProps) {
  const t = useTranslations('tools.owner.preview');
  const people = t.raw('people') as [string, string][];
  const zones = ['primary', 'people', ''];
  return (
    <div className={`${CARD} tw:gap-3`} aria-hidden="true">
      <Zone
        on={on('claim')}
        className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2.5 tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:p-3"
      >
        <div className="tw:text-[14px] tw:leading-[1.45]">
          <b className="tw:text-[#101828]">{t('name')}</b>
          <br />
          <span className="tw:text-[13px] tw:text-[#475467]">{t('onMaps')}</span>
        </div>
        <span className="tw:rounded-lg tw:bg-[#0d4640] tw:px-2.5 tw:py-2 tw:text-[13px] tw:font-semibold tw:text-white">{t('claim')}</span>
      </Zone>

      <div className="tw:flex tw:flex-col tw:gap-2">
        <div className="tw:text-[13px] tw:font-bold tw:text-[#344054]">{t('path')}</div>
        <div className="tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:text-[14px]">
          {people.map(([email, role], i) => (
            <Zone
              key={email}
              on={!!zones[i] && on(zones[i])}
              className={`tw:flex tw:flex-wrap tw:justify-between tw:gap-x-2 tw:gap-y-0.5 tw:border-0 tw:border-b tw:border-solid tw:border-[#eaecf0] tw:px-3 tw:py-2.5 ${i === 0 ? 'tw:rounded-t-xl' : ''}`}
            >
              <span className="tw:text-[#101828]" style={{ overflowWrap: 'anywhere' }}>
                {email}
              </span>
              <span className={`tw:font-semibold ${i === 0 ? 'tw:text-[#0d4640]' : 'tw:text-[#344054]'}`}>{role}</span>
            </Zone>
          ))}
          <div className="tw:px-3 tw:py-2.5 tw:font-semibold tw:text-[#0d4640]">{t('add')}</div>
        </div>
      </div>

      <Zone
        on={on('request')}
        className="tw:flex tw:flex-col tw:gap-1 tw:rounded-xl tw:border tw:border-solid tw:border-[#fbebcb] tw:bg-[#fffbf2] tw:p-3 tw:text-[14px] tw:leading-normal"
      >
        <b className="tw:text-[#101828]">{t('requestTitle')}</b>
        <span className="tw:text-[#344054]">{t('requestText')}</span>
      </Zone>

      {/* border inline: without preflight, a border-style utility alone draws the browser's medium width */}
      <Zone on={on('confirm')} className="tw:rounded-xl tw:p-3 tw:text-[14px] tw:leading-normal tw:text-[#344054]" style={{ border: '1px dashed #b5d3c9' }}>
        <b className="tw:text-[#0d4640]">{t('confirmTitle')}</b> {t('confirmText')}
      </Zone>
    </div>
  );
}

/** Per page: the sample screen and which of its zones light up for each step (same order as the steps). */
export const PREVIEWS = {
  gbp: { Component: GbpPreview, zones: [['name', 'photos'], ['name'], ['cat'], ['addr'], ['contact'], ['verify'], ['hours', 'photos', 'desc']] },
  owner: { Component: OwnerPreview, zones: [['claim'], ['people'], ['request'], ['confirm'], ['primary']] },
} as const satisfies Record<string, { Component: (p: PreviewProps) => ReactNode; zones: readonly (readonly string[])[] }>;

export type PreviewId = keyof typeof PREVIEWS;
