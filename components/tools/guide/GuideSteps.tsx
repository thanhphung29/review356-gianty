'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { KIND_COLOR, PinIcon } from '../ToolIcon';
import { askAi, ChatIcon } from './ask-ai';
import { IllustrationFrame, PREVIEWS, ZoneStep, type PreviewId } from './previews';
import { CurrentStep, useAskParams, useTrackStep } from './step-tracking';

type Step = { title: string; hint: string; points?: string[]; text?: string | string[]; ok?: string; bad?: string; note?: string };

const FONT = 'var(--font-be-vietnam-pro), sans-serif';
const SMALL_BTN = { fontFamily: FONT, fontSize: 14, fontWeight: 600, lineHeight: 1.4 } as const;

/**
 * Steps + a sample screen whose matching parts light up, with do/avoid or a note.
 * - 'accordion' (default): accordion of steps on the left, sample screen (+ do/avoid) on the right.
 * - 'rows': all steps in one row on top; below it the active step's content (+ do/avoid) next to the sample screen.
 * `ns` holds the page texts (steps.items, steps.progress, steps.askQuestion, preview.label).
 */
type Props = {
  ns: string;
  location: string;
  layout?: 'accordion' | 'rows';
  /** 'rows' layout: one icon per step, shown in a map pin like the /tools cards (default: the step number) */
  icons?: IconDefinition[];
  /** sample screen on the right (with do/avoid or a note under it) … */
  preview?: PreviewId;
  /** … or custom right-hand content; `on(zone)` = that zone belongs to the active step */
  side?: (on: (zone: string) => boolean) => ReactNode;
  /** `side` is only an illustration (no live tool): shown in the same illustration frame as `preview` */
  sideIllustration?: boolean;
  /** hide the title above `side` (kept for screen readers) */
  hideSideLabel?: boolean;
  /** zones lit per step when using `side` */
  zones?: readonly (readonly string[])[];
  /** extra content inside a step's panel (e.g. the form of a tool), by step index */
  extra?: (index: number) => ReactNode;
  /** steps with a form: has the visitor changed it (undefined = no form in that step); sent with "Next" / "Start over" */
  formChanged?: (index: number) => boolean | undefined;
  /** phrases in the step texts that become links (new tab), e.g. { 'Rich Results Test': 'https://…' } */
  textLinks?: Record<string, string>;
};

/** Turns each phrase of `links` found in `text` into a link opening in a new tab. */
function linkify(text: string, links: Record<string, string> | undefined, newTab: string): ReactNode {
  const phrases = Object.keys(links ?? {}).filter((k) => text.includes(k));
  if (!links || !phrases.length) return text;
  const re = new RegExp(`(${phrases.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`);
  return text.split(re).map((part, i) =>
    links[part] ? (
      <a
        key={i}
        href={links[part]}
        target="_blank"
        rel="noopener noreferrer"
        className="tw:font-semibold tw:text-[#0d4640]! tw:underline! tw:decoration-[#0d4640]/40 tw:underline-offset-[3px] tw:hover:text-[#145b53]! tw:hover:decoration-[#145b53]"
      >
        {part}
        <span className="tw:sr-only"> {newTab}</span>
      </a>
    ) : (
      part
    ),
  );
}

export default function GuideSteps({
  ns,
  location,
  layout = 'accordion',
  icons,
  preview,
  side,
  sideIllustration,
  hideSideLabel,
  zones: sideZones = [],
  extra,
  formChanged,
  textLinks,
}: Props) {
  const t = useTranslations(ns);
  const tg = useTranslations('tools.guide.steps');
  const ta = useTranslations('tools.guide.appendix');
  const steps = t.raw('steps.items') as Step[];
  const Preview = preview ? PREVIEWS[preview].Component : null;
  const zones = preview ? PREVIEWS[preview].zones : sideZones;
  const [cur, setCur] = useState(1);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRowRef = useRef<HTMLOListElement>(null);
  const userPicked = useRef(false);
  const trackStep = useTrackStep();
  const askParams = useAskParams();
  const pick = (n: number, action: 'step' | 'next' | 'restart' = 'step') => {
    // `cur` is still the step being left
    const changed = action === 'step' ? undefined : formChanged?.(cur - 1);
    trackStep(n, action, changed === undefined ? undefined : { step: cur, changed });
    userPicked.current = true;
    setCur(n);
  };

  const gridRef = useRef<HTMLDivElement>(null);

  /*
   * After "Next" / picking a step, scroll to it.
   * - rows: keep the active step visible in the step row (it scrolls sideways on small screens) and, when "Next" was
   *   pressed further down, bring the step row back just below the sticky site header.
   * - accordion: opening a step collapses the previous one, which can move the page a lot.
   *   - Two columns (lg): the top of the whole block when the step and the highlighted part ([data-lit]) of the right
   *     column fit on screen from there; otherwise the step's top.
   *   - One column (phones/tablets): the step's title just below the sticky site header.
   */
  useEffect(() => {
    if (!userPicked.current) return;
    userPicked.current = false;
    const grid = gridRef.current;
    if (!grid) return;
    const HEADER = matchMedia('(max-width: 640px)').matches ? 76 : 84; // sticky site header (64 / 72px) + air
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

    if (layout === 'rows') {
      const row = stepRowRef.current;
      const item = row?.children[cur - 1] as HTMLElement | undefined;
      if (row && item && row.scrollWidth > row.clientWidth) {
        row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior });
      }
      const top = grid.getBoundingClientRect().top;
      if (top < HEADER - 8) scrollTo({ top: scrollY + top - HEADER, behavior });
      return;
    }

    const el = stepRefs.current[cur - 1];
    if (!el) return;
    const step = el.getBoundingClientRect();
    let top = step.top;
    if (matchMedia('(min-width: 1024px)').matches) {
      const room = innerHeight - HEADER - 12;
      const lit = [...grid.querySelectorAll('[data-lit]')].filter((z) => z.getClientRects().length).map((z) => z.getBoundingClientRect());
      const bottom = Math.max(step.bottom, ...lit.map((r) => r.bottom));
      const box = grid.getBoundingClientRect();
      if (bottom - box.top <= room) top = box.top;
      if (top >= HEADER - 8 && bottom <= innerHeight) return; // already in view
    } else if (Math.abs(top - HEADER) < 12) return;
    scrollTo({ top: scrollY + top - HEADER, behavior });
  }, [cur, layout]);
  const total = steps.length;
  const active = steps[cur - 1];
  const on = (z: string) => (zones[cur - 1] as readonly string[] | undefined)?.includes(z) ?? false;

  /** Sample screen in an illustration frame, or custom content. */
  const screen =
    Preview && preview ? (
      <IllustrationFrame
        label={t('preview.label')}
        url={(PREVIEWS[preview] as { url?: string }).url}
        step={zones[cur - 1]?.length ? cur : undefined}
        bare={layout === 'rows'}
      >
        <ZoneStep.Provider value={cur}>
          <Preview on={on} />
        </ZoneStep.Provider>
      </IllustrationFrame>
    ) : sideIllustration ? (
      <IllustrationFrame label={t('preview.label')} step={zones[cur - 1]?.length ? cur : undefined} bare={layout === 'rows'}>
        <ZoneStep.Provider value={cur}>
          <div className="tw:p-4">{side?.(on)}</div>
        </ZoneStep.Provider>
      </IllustrationFrame>
    ) : (
      <>
        <div className={hideSideLabel ? 'tw:sr-only' : 'tw:text-[13px] tw:font-semibold tw:tracking-[0.6px] tw:text-[#475467] tw:uppercase'}>
          {t('preview.label')}
        </div>
        {side?.(on)}
      </>
    );

  /** Do / avoid, or a note, for the active step. */
  const guidance = active.ok ? (
    // side by side, except in the narrow 1/3 column of the 'rows' layout on desktop
    <div className={`tw:grid tw:gap-2.5 tw:sm:grid-cols-2 ${layout === 'rows' ? 'tw:lg:grid-cols-1' : ''}`}>
      <div className="tw:flex tw:flex-col tw:gap-1 tw:rounded-xl tw:border tw:border-[#abefc6] tw:bg-[#ecfdf3] tw:px-3.5 tw:py-3">
        <div className="tw:flex tw:items-center tw:gap-1.5 tw:text-[13px] tw:font-bold tw:text-[#067647]">
          <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
          {tg('do')}
        </div>
        <div className="tw:text-[14px] tw:leading-normal tw:text-[#101828]">{active.ok}</div>
      </div>
      <div className="tw:flex tw:flex-col tw:gap-1 tw:rounded-xl tw:border tw:border-[#fecdca] tw:bg-[#fef3f2] tw:px-3.5 tw:py-3">
        <div className="tw:flex tw:items-center tw:gap-1.5 tw:text-[13px] tw:font-bold tw:text-[#b42318]">
          <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
          {tg('avoid')}
        </div>
        <div className="tw:text-[14px] tw:leading-normal tw:text-[#101828]">{active.bad}</div>
      </div>
    </div>
  ) : active.note ? (
    <div className="tw:rounded-xl tw:border tw:border-[#eaecf0] tw:bg-[#f5f7fb] tw:px-3.5 tw:py-3 tw:text-[14px] tw:leading-normal tw:text-[#344054]">
      {active.note}
    </div>
  ) : null;

  /** Text, points, extra content and the "Ask AI" / "Next" buttons of a step. */
  const body = (s: Step, i: number) => (
    <>
      {s.text &&
        [s.text].flat().map((p) => (
          <p key={p} className="tw:m-0 tw:text-[15px] tw:leading-[1.55] tw:text-[#344054]">
            {linkify(p, textLinks, ta('newTab'))}
          </p>
        ))}
      {s.points && (
        <ul className="tw:m-0 tw:flex tw:flex-col tw:gap-1.5 tw:pl-[18px] tw:text-[15px] tw:leading-[1.55] tw:text-[#344054]">
          {s.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {extra?.(i)}
      {/* one row in the narrow desktop step panel: tighter gap/padding (still wraps if a language needs more room) */}
      <div className="tw:flex tw:flex-wrap tw:gap-2.5 tw:lg:gap-1.5">
        <button
          type="button"
          onClick={() => askAi(t('steps.askQuestion', { n: i + 1, title: s.title }), `${location}_step`, { params: askParams({ step: i + 1 }) })}
          className="tw:inline-flex tw:min-h-[38px] tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-full tw:border tw:border-[#b5d3c9] tw:bg-white tw:px-3.5 tw:py-2 tw:text-[14px] tw:whitespace-nowrap tw:lg:px-3 tw:font-semibold tw:text-[#0d4640] tw:transition-colors tw:hover:bg-[#f2f8f5]"
          style={SMALL_BTN}
        >
          <ChatIcon size={14} />
          {tg('ask')}
        </button>
        <button
          type="button"
          onClick={() => (cur < total ? pick(cur + 1, 'next') : pick(1, 'restart'))}
          className="tw:min-h-[38px] tw:cursor-pointer tw:rounded-full tw:border-0 tw:bg-[#0d4640] tw:px-4 tw:py-2 tw:text-[14px] tw:font-semibold tw:whitespace-nowrap tw:text-white tw:lg:px-3.5 tw:transition-colors tw:hover:bg-[#145b53]"
          style={SMALL_BTN}
        >
          {cur < total ? tg('next') : tg('restart')}
        </button>
      </div>
    </>
  );

  if (layout === 'rows') {
    return (
      <CurrentStep value={cur}>
        <div ref={gridRef} className="tw:flex tw:scroll-mt-24 tw:flex-col tw:gap-6">
          {/*
           * Row 1: stepper — map pins (same shape as the /tools card icons) joined by a line, titles centred underneath; scrolls sideways when it
           * doesn't fit. No gap between items: each item draws the line from its circle to the next item's circle.
           * px with `!`: the legacy `ol{padding:0}` beats utilities.
           */}
          <ol
            ref={stepRowRef}
            aria-label={t('steps.progress', { cur, total })}
            className="tw:m-0 tw:-mx-5 tw:flex tw:list-none tw:snap-x tw:overflow-x-auto tw:scroll-px-5 tw:px-5! tw:pt-1 tw:pb-2 tw:lg:mx-0 tw:lg:grid tw:lg:overflow-visible tw:lg:px-0!"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))`, scrollbarWidth: 'none' }}
          >
            {steps.map((s, i) => {
              const n = i + 1;
              const isOn = n === cur;
              const done = n < cur;
              return (
                <li key={s.title} className="tw:relative tw:flex tw:w-[112px] tw:flex-none tw:snap-start tw:lg:w-auto">
                  {/* line to the next step's pin (pin: 44px + 7px margin, centre 29px from the top; clear of the ring) */}
                  {n < total && (
                    <span
                      aria-hidden="true"
                      className={`tw:absolute tw:top-[28px] tw:h-0.5 tw:rounded-full tw:transition-colors tw:duration-300 ${done ? 'tw:bg-[#0d4640]' : 'tw:bg-[#d0d5dd]'}`}
                      style={{ left: 'calc(50% + 36px)', right: 'calc(-50% + 36px)' }}
                    />
                  )}
                  <button
                    type="button"
                    id={`guide-step-${n}`}
                    aria-current={isOn ? 'step' : undefined}
                    aria-controls="guide-step-panel"
                    onClick={() => pick(n)}
                    className="tw:group tw:flex tw:w-full tw:cursor-pointer tw:flex-col tw:items-center tw:gap-2.5 tw:rounded-xl tw:border-0 tw:bg-transparent tw:px-1.5 tw:pb-1 tw:text-center"
                    style={{ fontFamily: FONT }}
                  >
                    {/* pin + the step number in a small badge on its top-right */}
                    <span className="tw:relative tw:flex">
                      {/* active: teal pin with a soft teal ring; done: teal pin; upcoming: grey pin (teal on hover) */}
                      <PinIcon
                        icon={icons?.[i]}
                        color={isOn || done ? KIND_COLOR.guide : '#d0d5dd'}
                        className={`tw:m-[7px] tw:size-11 tw:text-[14px] tw:transition-[background-color,box-shadow] tw:duration-300 ${
                          isOn
                            ? 'tw:shadow-[0_0_0_6px_#d3e6df,0_8px_20px_rgba(13,70,64,.22)]'
                            : `tw:shadow-[0_0_0_6px_#fff] ${done ? '' : 'tw:group-hover:bg-[#5b8e86]!'}`
                        }`}
                      >
                        {!icons?.[i] && <span className="tw:rotate-45 tw:font-bold tw:text-white">{n}</span>}
                      </PinIcon>
                      <span
                        aria-hidden="true"
                        className={`tw:absolute tw:top-0 tw:-right-0.5 tw:flex tw:size-5 tw:items-center tw:justify-center tw:rounded-full tw:bg-white tw:text-[11px] tw:leading-none tw:font-bold tw:transition-colors ${isOn || done ? 'tw:text-[#0d4640]' : 'tw:text-[#98a2b3]'}`}
                        style={{ border: `1.5px solid ${isOn || done ? '#0d4640' : '#d0d5dd'}` }}
                      >
                        {n}
                      </span>
                    </span>
                    <span
                      className={`tw:text-[14px] tw:leading-snug tw:transition-colors ${
                        isOn ? 'tw:font-bold tw:text-[#0d4640]' : 'tw:font-medium tw:text-[#98a2b3] tw:group-hover:text-[#0d4640]'
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Row 2: the active step (1/3) + the sample screen (2/3), same height (the shorter one stretches) */}
          <div className="tw:grid tw:gap-8 tw:lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div
              id="guide-step-panel"
              role="region"
              aria-labelledby={`guide-step-${cur}`}
              className="tw:flex tw:min-w-0 tw:flex-col tw:gap-3.5 tw:rounded-[18px] tw:border tw:border-[#0d4640] tw:bg-[#e5f0ec] tw:p-5 tw:sm:p-6"
            >
              <div className="tw:flex tw:flex-col tw:gap-1">
                <span className="tw:text-[13px] tw:font-semibold tw:text-[#475467]">{t('steps.progress', { cur, total })}</span>
                <h3 className="tw:m-0 tw:text-[22px] tw:leading-tight tw:font-bold tw:text-[#101828]">{active.title}</h3>
              </div>
              {body(active, cur - 1)}
              {guidance}
            </div>
            {/* a sample screen only on desktop (lg+): too small to read on tablet / mobile; a live tool (`side`) always */}
            {/* a live tool (`side`) next to a long form: sticks below the header so its output stays in view while filling in */}
            <div
              className={`tw:min-w-0 tw:flex-col ${preview || sideIllustration ? 'tw:hidden tw:lg:flex' : 'tw:flex tw:gap-3 tw:lg:sticky tw:lg:top-28 tw:lg:self-start'}`}
            >
              {screen}
            </div>
          </div>
        </div>
      </CurrentStep>
    );
  }

  return (
    <CurrentStep value={cur}>
      <div ref={gridRef} className="tw:grid tw:items-start tw:gap-8 tw:lg:grid-cols-2">
        {/* Left: progress + accordion of steps */}
        <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-3">
          <div className="tw:flex tw:items-center tw:gap-3 tw:text-[14px] tw:font-medium tw:text-[#475467]">
            <span className="tw:whitespace-nowrap">{t('steps.progress', { cur, total })}</span>
            <div
              className="tw:h-1.5 tw:flex-1 tw:overflow-hidden tw:rounded-full tw:bg-[#eaecf0]"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={cur}
              aria-label={t('steps.progress', { cur, total })}
            >
              <div
                className="tw:h-full tw:rounded-full tw:bg-[#0d4640] tw:transition-[width] tw:duration-300"
                style={{ width: `${Math.round((cur / total) * 100)}%` }}
              />
            </div>
          </div>

          {steps.map((s, i) => {
            const n = i + 1;
            const isOn = n === cur;
            const done = n < cur;
            return (
              <div
                key={s.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={`tw:overflow-hidden tw:rounded-[14px] tw:border tw:transition-colors ${isOn ? 'tw:border-[#0d4640] tw:bg-[#e5f0ec]' : 'tw:border-[#eaecf0] tw:bg-white tw:hover:border-[#b5d3c9]'}`}
              >
                <button
                  type="button"
                  id={`guide-step-${n}`}
                  aria-expanded={isOn}
                  aria-controls={`guide-step-${n}-panel`}
                  onClick={() => pick(n)}
                  className="tw:flex tw:min-h-14 tw:w-full tw:cursor-pointer tw:items-center tw:gap-3.5 tw:border-0 tw:bg-transparent tw:px-4 tw:py-3.5 tw:text-left"
                  style={{ fontFamily: FONT }}
                >
                  <span
                    className={`tw:flex tw:size-[30px] tw:flex-none tw:items-center tw:justify-center tw:rounded-full tw:text-[14px] tw:font-bold ${isOn || done ? 'tw:bg-[#0d4640] tw:text-white' : 'tw:bg-[#f2f4f7] tw:text-[#344054]'}`}
                  >
                    {done ? <FontAwesomeIcon icon={faCheck} aria-hidden="true" /> : n}
                  </span>
                  <span className="tw:flex-1 tw:text-[16px] tw:font-semibold tw:text-[#101828]">{s.title}</span>
                  <span className="tw:hidden tw:text-right tw:text-[13px] tw:text-[#475467] tw:sm:inline">{s.hint}</span>
                </button>

                {isOn && (
                  <div
                    id={`guide-step-${n}-panel`}
                    role="region"
                    aria-labelledby={`guide-step-${n}`}
                    className="tw:flex tw:flex-col tw:gap-3 tw:px-4 tw:pb-4 tw:sm:pl-[60px]"
                  >
                    {body(s, i)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: sample screen or custom content + do/avoid / note for the active step */}
        <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-3.5 tw:lg:sticky tw:lg:top-28">
          {screen}
          {guidance}
        </div>
      </div>
    </CurrentStep>
  );
}
