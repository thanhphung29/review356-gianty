'use client';

import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCouch, faEllipsisVertical, faImage, faLock, faMugHot, faStore, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';

/** Sample screens shown next to the steps; `on(zone)` says which parts light up for the active step. */
export type PreviewProps = { on: (zone: string) => boolean };

/** Active step number, provided by <GuideSteps> around a sample screen: lit zones show it as a marker. */
export const ZoneStep = createContext<number | null>(null);

/**
 * Gold ring around a highlighted part of a sample screen. Inside <ZoneStep> (the illustration frame) a lit zone also
 * shows the step's number and rises above the frame's dark veil, so only the active step's parts stay bright
 * (with the card's white behind them unless the zone has its own background).
 */
export function Zone({ on, className = '', style, children }: { on: boolean; className?: string; style?: CSSProperties; children: ReactNode }) {
  const step = useContext(ZoneStep);
  const raised = on && step !== null;
  return (
    <div
      data-lit={on ? '' : undefined}
      className={`tw:relative tw:transition-shadow tw:duration-300 ${raised ? 'tw:z-[2]' : ''} ${className}`}
      style={{
        ...(raised && !className.includes('tw:bg-') && !style?.background ? { background: '#fff' } : null),
        ...style,
        boxShadow: on ? '0 0 0 3px #e3a73c, 0 0 0 7px #fbebcb' : '0 0 0 0 transparent',
      }}
    >
      {children}
      {raised && <StepMarker n={step} className="tw:absolute tw:-top-3 tw:-left-3 tw:z-10" />}
    </div>
  );
}

/** Gold numbered dot on a lit zone: the active step's number. */
function StepMarker({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      className={`tw:pointer-events-none tw:flex tw:size-6 tw:flex-none tw:items-center tw:justify-center tw:rounded-full tw:bg-[#e3a73c] tw:text-[12px] tw:leading-none tw:font-bold tw:text-[#101828] tw:shadow-[0_2px_6px_rgba(16,24,40,.25)] ${className}`}
      style={{ border: '2px solid #fff' }}
    >
      {n}
    </span>
  );
}

/**
 * Showcase around a sample screen so it can't be mistaken for the site's own UI: dotted backdrop with a dashed
 * edge, an "Illustration · sample data" header, an optional browser bar with the Google address the screen
 * imitates, and a dark veil that leaves only the active step's zones bright.
 */
export function IllustrationFrame({
  label,
  url,
  step,
  bare = false,
  children,
}: {
  label: string;
  url?: string;
  step?: number;
  /** only the browser window: no dashed showcase and no visible title/note; the badge moves into the browser bar */
  bare?: boolean;
  children: ReactNode;
}) {
  const t = useTranslations('tools.guide.illustration');
  const badge = (
    <span
      className="tw:inline-flex tw:flex-none tw:items-center tw:gap-1.5 tw:rounded-full tw:bg-[#fbebcb] tw:px-2.5 tw:py-1 tw:text-[12px] tw:font-bold tw:tracking-[0.6px] tw:text-[#8a5a0b] tw:uppercase"
      style={{ border: '1px solid #efd9a9' }}
    >
      <FontAwesomeIcon icon={faImage} aria-hidden="true" />
      {t('badge')}
    </span>
  );
  return (
    <figure
      className={`tw:m-0 tw:flex tw:flex-col tw:gap-3 ${bare ? 'tw:flex-1' : 'tw:rounded-[22px] tw:p-3 tw:sm:p-4'}`}
      style={bare ? undefined : { border: '2px dashed #d6cdb8', background: 'radial-gradient(#ddd5c3 1px, transparent 1.2px) 0 0 / 14px 14px, #f7f3ea' }}
    >
      {bare ? (
        <figcaption className="tw:sr-only">
          {label}. {t('note')}
        </figcaption>
      ) : (
        <figcaption className="tw:flex tw:flex-wrap tw:items-start tw:justify-between tw:gap-x-3 tw:gap-y-2 tw:px-1">
          <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-0.5">
            <span className="tw:text-[15px] tw:leading-snug tw:font-semibold tw:text-[#101828]">{label}</span>
            <span className="tw:text-[13px] tw:leading-snug tw:text-[#667085]">{t('note')}</span>
          </div>
          {badge}
        </figcaption>
      )}

      {/* bare: no showcase around it, so a stronger shadow lifts the window off the page */}
      <div
        className={`tw:rounded-[14px] tw:bg-white ${bare ? 'tw:flex tw:flex-1 tw:flex-col ' : ''}${bare ? 'tw:shadow-[0_24px_56px_rgba(16,24,40,.28),0_6px_16px_rgba(16,24,40,.14)]' : 'tw:shadow-[0_8px_24px_rgba(16,24,40,.08)]'}`}
        style={{ border: '1px solid #e4e7ec' }}
      >
        {url && (
          <div
            className="tw:flex tw:items-center tw:gap-2.5 tw:rounded-t-[14px] tw:bg-[#f2f4f7] tw:px-3 tw:py-2"
            style={{ borderBottom: '1px solid #e4e7ec' }}
            aria-hidden="true"
          >
            <span className="tw:flex tw:gap-1.5">
              {['#f97066', '#fdb022', '#32d583'].map((c) => (
                <span key={c} className="tw:size-2.5 tw:rounded-full" style={{ background: c }} />
              ))}
            </span>
            <span className="tw:flex tw:min-w-0 tw:flex-1 tw:items-center tw:gap-1.5 tw:rounded-full tw:bg-white tw:px-3 tw:py-1 tw:text-[12px] tw:text-[#667085]">
              <FontAwesomeIcon icon={faLock} className="tw:text-[10px]" />
              <span className="tw:truncate">{url}</span>
            </span>
            {bare && badge}
          </div>
        )}
        {bare && !url && (
          <div className="tw:flex tw:justify-end tw:px-3 tw:py-3" aria-hidden="true">
            {badge}
          </div>
        )}
        {/* Dark veil over the sample screen (not the browser bar): only the lit zones (z-index 2) stay bright. */}
        {/* bare: fills the height the layout gives it (the veil too) */}
        <div className={`tw:relative ${bare ? 'tw:flex-1' : ''}`}>
          {children}
          {step !== undefined && (
            <div
              aria-hidden="true"
              className={`tw:pointer-events-none tw:absolute tw:inset-0 tw:z-[1] tw:bg-[#101828]/55 tw:transition-opacity ${url ? 'tw:rounded-b-[14px]' : 'tw:rounded-[14px]'}`}
            />
          )}
        </div>
      </div>
    </figure>
  );
}

/** Body of a sample screen; the window around it (border, browser bar) comes from <IllustrationFrame>. */
const CARD = 'tw:flex tw:flex-col tw:p-4';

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
            className={`tw:flex tw:h-[120px] tw:flex-col tw:items-center tw:justify-center tw:gap-2 tw:p-2 tw:text-center tw:text-[12px] tw:leading-tight tw:text-[#475467] ${['tw:rounded-l-[10px]', '', 'tw:rounded-r-[10px]'][i]}`}
            style={{
              background: `repeating-linear-gradient(135deg, transparent 0 9px, rgba(255,255,255,.45) 9px 11px), ${['#d9e2ec', '#e4e9f0', '#eceff4'][i]}`,
            }}
          >
            <FontAwesomeIcon icon={[faStore, faCouch, faMugHot][i]} className="tw:text-[22px] tw:text-[#98a2b3]" />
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

const PIN = 'M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z';

/** Profile editing › Location screen (change-address): old address → new address, pin at the entrance. */
function AddressPreview({ on }: PreviewProps) {
  const t = useTranslations('tools.address.preview');
  const path = t.raw('path') as string[];
  const channels = t.raw('channels') as string[];
  return (
    <div className={`${CARD} tw:gap-3`} aria-hidden="true">
      <Zone on={on('open')} className="tw:self-start tw:rounded-lg tw:px-1.5 tw:py-1 tw:text-[13px] tw:text-[#475467]">
        {path.slice(0, -1).map((p) => `${p} › `)}
        <b className="tw:text-[#101828]">{path[path.length - 1]}</b>
      </Zone>

      <Zone on={on('field')} className="tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl tw:p-2">
        <span className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">{t('address')}</span>
        <span className="tw:text-[14px] tw:text-[#b42318] tw:line-through">{t('oldAddress')}</span>
        <span className="tw:rounded-[10px] tw:border tw:border-solid tw:border-[#0d4640] tw:px-3 tw:py-2.5 tw:text-[15px] tw:font-semibold tw:text-[#101828]">
          {t('newAddress')}
        </span>
      </Zone>

      {/* Pins are placed in % so the dashed line between them holds at any width. */}
      <Zone on={on('pin')} className="tw:relative tw:h-[170px] tw:rounded-xl tw:bg-[#e3eedd]">
        <div className="tw:absolute tw:inset-x-0 tw:top-[70px] tw:h-[18px] tw:bg-white" />
        <div className="tw:absolute tw:inset-y-0 tw:left-[42%] tw:w-4 tw:bg-white" />
        <svg className="tw:absolute tw:inset-0 tw:size-full" viewBox="0 0 100 170" preserveAspectRatio="none" fill="none">
          <path d="M24 44 L64 110" stroke="#0d4640" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="tw:absolute tw:top-[30px] tw:left-[20%] tw:flex tw:-translate-x-1/2 tw:flex-col tw:items-center tw:gap-0.5">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#98a2b3">
            <path d={PIN} />
          </svg>
          <span className="tw:text-[11px] tw:whitespace-nowrap tw:text-[#475467]">{t('oldPin')}</span>
        </div>
        <div className="tw:absolute tw:top-[94px] tw:left-[68%] tw:flex tw:-translate-x-1/2 tw:flex-col tw:items-center tw:gap-0.5">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#d92d20" stroke="#fff" strokeWidth="1.5">
            <path d={PIN} />
          </svg>
          <span className="tw:rounded-md tw:bg-white tw:px-1.5 tw:py-px tw:text-[11px] tw:font-semibold tw:whitespace-nowrap tw:text-[#101828]">
            {t('newPin')}
          </span>
        </div>
      </Zone>

      <div className="tw:flex tw:flex-wrap tw:gap-2 tw:text-[13px] tw:font-semibold">
        <Zone on={on('keep')} className="tw:rounded-full tw:bg-[#ecfdf3] tw:px-3 tw:py-1.5 tw:text-[#067647]">
          {t('keep')}
        </Zone>
        <Zone on={on('review')} className="tw:rounded-full tw:bg-[#fdf3df] tw:px-3 tw:py-1.5 tw:text-[#8a5a0b]">
          {t('review')}
        </Zone>
      </div>

      <Zone on={on('sync')} className="tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl tw:p-2">
        <span className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">{t('sync')}</span>
        <div className="tw:grid tw:grid-cols-3 tw:gap-2 tw:text-center tw:text-[13px] tw:text-[#101828]">
          {channels.map((c) => (
            <span key={c} className="tw:rounded-[10px] tw:border tw:border-solid tw:border-[#eaecf0] tw:p-2">
              {c}
            </span>
          ))}
        </div>
      </Zone>
    </div>
  );
}

/** Dark cells of a made-up 11×11 pattern: an illustration, not a scannable code. */
const QR_CELLS = [
  '4,0 6,0',
  '5,1',
  '4,2 6,2',
  '5,3',
  '0,4 2,4 4,4 5,4 7,4 9,4',
  '1,5 3,5 6,5 8,5 10,5',
  '0,6 4,6 5,6 7,6',
  '5,7 8,7 10,7',
  '4,8 6,8 7,8 9,8',
  '5,9 8,9',
  '4,10 6,10 9,10 10,10',
]
  .join(' ')
  .split(' ')
  .map((c) => c.split(',').map(Number));

export function QrSketch({ size = 72 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-1 -1 13 13"
      fill="#0d4640"
      className="tw:flex-none tw:rounded-lg tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-white"
    >
      {[
        [0, 0],
        [8, 0],
        [0, 8],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.25} y={y + 0.25} width="2.5" height="2.5" fill="none" stroke="#0d4640" strokeWidth="0.5" />
          <rect x={x + 1} y={y + 1} width="1" height="1" />
        </g>
      ))}
      {QR_CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}

/** Appeal case file (appeal): Google's notice, checked details, evidence, the appeal sent, a reported review. */
function AppealPreview({ on }: PreviewProps) {
  const t = useTranslations('tools.appealGuide.preview');
  const checked = t.raw('checked') as string[];
  const evidence = t.raw('evidence') as string[];
  return (
    <div className={`${CARD} tw:gap-3`} aria-hidden="true">
      <Zone
        on={on('notice')}
        className="tw:flex tw:items-start tw:gap-2.5 tw:rounded-xl tw:border tw:border-solid tw:border-[#fecdca] tw:bg-[#fef3f2] tw:p-3 tw:text-[14px] tw:leading-normal"
      >
        <FontAwesomeIcon icon={faTriangleExclamation} className="tw:mt-1 tw:text-[#b42318]" />
        <div className="tw:flex tw:flex-col">
          <b className="tw:text-[#101828]">{t('noticeTitle')}</b>
          <span className="tw:text-[#344054]">{t('noticeText')}</span>
        </div>
      </Zone>

      <Zone on={on('fix')} className="tw:flex tw:flex-wrap tw:gap-2 tw:rounded-xl tw:p-1.5">
        {checked.map((c) => (
          <span key={c} className="tw:rounded-full tw:bg-[#ecfdf3] tw:px-3 tw:py-1.5 tw:text-[13px] tw:font-semibold tw:text-[#067647]">
            {c}
          </span>
        ))}
      </Zone>

      <Zone on={on('evidence')} className="tw:flex tw:flex-col tw:gap-2 tw:rounded-xl tw:p-1.5">
        <span className="tw:text-[13px] tw:font-bold tw:text-[#344054]">{t('evidenceTitle')}</span>
        <div className="tw:grid tw:grid-cols-2 tw:gap-2 tw:text-[13px] tw:leading-snug tw:text-[#344054]">
          {evidence.map((e) => (
            <div key={e} className="tw:flex tw:min-h-16 tw:items-end tw:rounded-[10px] tw:bg-[#f2f4f7] tw:p-2">
              {e}
            </div>
          ))}
        </div>
      </Zone>

      <Zone on={on('submit')} className="tw:flex tw:flex-wrap tw:items-center tw:gap-2.5 tw:rounded-xl tw:p-2 tw:text-[13px]">
        <span className="tw:font-bold tw:text-[#0d4640]">{t('sent')}</span>
        <span className="tw:min-w-4 tw:flex-1" style={{ borderTop: '2px dashed #b5d3c9' }} />
        <span className="tw:rounded-full tw:bg-[#fdf3df] tw:px-2.5 tw:py-1 tw:font-semibold tw:text-[#8a5a0b]">{t('waiting')}</span>
      </Zone>

      <Zone
        on={on('report')}
        className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2.5 tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:px-3 tw:py-2.5 tw:text-[13px]"
      >
        <span className="tw:text-[#344054]">{t('badReview')}</span>
        <span className="tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-lg tw:border tw:border-solid tw:border-[#b5d3c9] tw:px-2 tw:py-1 tw:font-semibold tw:whitespace-nowrap tw:text-[#0d4640]">
          <FontAwesomeIcon icon={faEllipsisVertical} />
          {t('report')}
        </span>
      </Zone>
    </div>
  );
}

/** Profile with a review, the owner's reply and the review invitation (google-policies). */
function PolicyPreview({ on }: PreviewProps) {
  const t = useTranslations('tools.policyGuide.preview');
  return (
    <div className={`${CARD} tw:gap-3`} aria-hidden="true">
      <div className="tw:flex tw:flex-col tw:gap-1">
        <Zone
          on={on('name')}
          className="tw:-ml-1.5 tw:self-start tw:rounded-lg tw:px-1.5 tw:py-0.5 tw:text-[22px] tw:leading-snug tw:font-bold tw:text-[#101828]"
        >
          {t('name')}
        </Zone>
        <Zone on={on('addr')} className="tw:-ml-1.5 tw:self-start tw:rounded-lg tw:px-1.5 tw:py-0.5 tw:text-[14px] tw:text-[#475467]">
          {t('category')} · {t('address')}
        </Zone>
      </div>

      <div className="tw:flex tw:flex-col tw:gap-2.5 tw:border-0 tw:border-t tw:border-solid tw:border-[#eaecf0] tw:pt-3 tw:text-[14px] tw:leading-normal tw:text-[#344054]">
        <div className="tw:text-[13px] tw:font-bold">{t('reviews')}</div>
        <Zone on={on('review')} className="tw:flex tw:flex-col tw:gap-2 tw:rounded-xl tw:bg-[#f9fafb] tw:p-3">
          <div className="tw:flex tw:items-center tw:gap-2.5">
            <span className="tw:flex tw:size-8 tw:items-center tw:justify-center tw:rounded-full tw:bg-[#d9e2ec] tw:text-[13px] tw:font-bold">A</span>
            <span className="tw:font-semibold tw:text-[#101828]">{t('customer')}</span>
          </div>
          <div>{t('review')}</div>
        </Zone>
        <Zone on={on('reply')} className="tw:ml-6 tw:rounded-r-[10px] tw:px-3 tw:py-2" style={{ borderLeft: '3px solid #b5d3c9' }}>
          <b className="tw:text-[#0d4640]">{t('replyTitle')}</b> {t('reply')}
        </Zone>
      </div>

      <div className="tw:grid tw:gap-2.5 tw:text-[13px] tw:leading-[1.45] tw:text-[#344054] tw:sm:grid-cols-2">
        <Zone on={on('invite')} className="tw:flex tw:items-center tw:gap-2.5 tw:rounded-xl tw:p-3" style={{ border: '1px dashed #b5d3c9' }}>
          <QrSketch size={44} />
          <div className="tw:flex tw:flex-col">
            <b>{t('inviteTitle')}</b>
            {t('invite')}
          </div>
        </Zone>
        <Zone on={on('update')} className="tw:flex tw:flex-col tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:p-3">
          <b>{t('updateTitle')}</b>
          {t('update')}
        </Zone>
      </div>
    </div>
  );
}

/** Per page: the sample screen, the Google address it imitates (browser bar) and which of its zones light up for each step (same order as the steps). */
export const PREVIEWS = {
  gbp: {
    Component: GbpPreview,
    url: 'google.com/maps',
    zones: [['name', 'photos'], ['name'], ['cat'], ['addr'], ['contact'], ['verify'], ['hours', 'photos', 'desc']],
  },
  owner: { Component: OwnerPreview, url: 'business.google.com', zones: [['claim'], ['people'], ['request'], ['confirm'], ['primary']] },
  address: { Component: AddressPreview, url: 'business.google.com', zones: [['keep'], ['open'], ['field', 'pin'], ['review'], ['sync']] },
  appeal: { Component: AppealPreview, zones: [['notice'], ['fix'], ['evidence'], ['submit'], ['report']] },
  policy: {
    Component: PolicyPreview,
    url: 'google.com/maps',
    zones: [['name'], ['addr'], ['review'], ['review', 'invite'], ['invite'], ['reply'], ['update']],
  },
} as const satisfies Record<string, { Component: (p: PreviewProps) => ReactNode; url?: string; zones: readonly (readonly string[])[] }>;

export type PreviewId = keyof typeof PREVIEWS;
