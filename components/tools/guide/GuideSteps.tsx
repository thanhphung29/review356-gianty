'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { askAi, ChatIcon } from './ask-ai';
import { IllustrationFrame, PREVIEWS, ZoneStep, type PreviewId } from './previews';

type Step = { title: string; hint: string; points?: string[]; text?: string | string[]; ok?: string; bad?: string; note?: string };

const FONT = 'var(--font-be-vietnam-pro), sans-serif';
const SMALL_BTN = { fontFamily: FONT, fontSize: 14, fontWeight: 600, lineHeight: 1.4 } as const;

/**
 * Accordion of steps (left) + a sample screen whose matching parts light up (right), with do/avoid or a note.
 * `ns` holds the page texts (steps.items, steps.progress, steps.askQuestion, preview.label).
 */
type Props = {
  ns: string;
  location: string;
  /** sample screen on the right (with do/avoid or a note under it) … */
  preview?: PreviewId;
  /** … or custom right-hand content; `on(zone)` = that zone belongs to the active step */
  side?: (on: (zone: string) => boolean) => ReactNode;
  /** zones lit per step when using `side` */
  zones?: readonly (readonly string[])[];
  /** extra content inside a step's panel (e.g. the form of a tool), by step index */
  extra?: (index: number) => ReactNode;
};

export default function GuideSteps({ ns, location, preview, side, zones: sideZones = [], extra }: Props) {
  const t = useTranslations(ns);
  const tg = useTranslations('tools.guide.steps');
  const steps = t.raw('steps.items') as Step[];
  const Preview = preview ? PREVIEWS[preview].Component : null;
  const zones = preview ? PREVIEWS[preview].zones : sideZones;
  const [cur, setCur] = useState(1);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const userPicked = useRef(false);
  const pick = (n: number) => {
    userPicked.current = true;
    setCur(n);
  };

  const gridRef = useRef<HTMLDivElement>(null);

  /*
   * After "Next" / picking a step, scroll to it: opening a step collapses the previous one, which can move the page a lot.
   * - Two columns (lg): the top of the whole block when the step and the highlighted part ([data-lit]) of the right
   *   column fit on screen from there; otherwise the step's top.
   * - One column (phones/tablets): the step's title just below the sticky site header.
   */
  useEffect(() => {
    if (!userPicked.current) return;
    userPicked.current = false;
    const el = stepRefs.current[cur - 1];
    const grid = gridRef.current;
    if (!el || !grid) return;
    const HEADER = matchMedia('(max-width: 640px)').matches ? 76 : 84; // sticky site header (64 / 72px) + air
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
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: scrollY + top - HEADER, behavior: smooth ? 'smooth' : 'auto' });
  }, [cur]);
  const total = steps.length;
  const active = steps[cur - 1];
  const on = (z: string) => (zones[cur - 1] as readonly string[] | undefined)?.includes(z) ?? false;

  const aside = (
    <>
      {Preview && preview ? (
        <IllustrationFrame label={t('preview.label')} url={(PREVIEWS[preview] as { url?: string }).url} step={zones[cur - 1]?.length ? cur : undefined}>
          <ZoneStep.Provider value={cur}>
            <Preview on={on} />
          </ZoneStep.Provider>
        </IllustrationFrame>
      ) : (
        <>
          <div className="tw:text-[13px] tw:font-semibold tw:tracking-[0.6px] tw:text-[#475467] tw:uppercase">{t('preview.label')}</div>
          {side?.(on)}
        </>
      )}

      {active.ok ? (
        <div className="tw:grid tw:gap-2.5 tw:sm:grid-cols-2">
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
      ) : null}
    </>
  );

  return (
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
                  {s.text &&
                    [s.text].flat().map((p) => (
                      <p key={p} className="tw:m-0 tw:text-[15px] tw:leading-[1.55] tw:text-[#344054]">
                        {p}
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
                  <div className="tw:flex tw:flex-wrap tw:gap-2.5">
                    <button
                      type="button"
                      onClick={() => askAi(t('steps.askQuestion', { n, title: s.title }), `${location}_step`)}
                      className="tw:inline-flex tw:min-h-[38px] tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-full tw:border tw:border-[#b5d3c9] tw:bg-white tw:px-3.5 tw:py-2 tw:text-[14px] tw:font-semibold tw:text-[#0d4640] tw:transition-colors tw:hover:bg-[#f2f8f5]"
                      style={SMALL_BTN}
                    >
                      <ChatIcon size={14} />
                      {tg('ask')}
                    </button>
                    <button
                      type="button"
                      onClick={() => pick(cur < total ? cur + 1 : 1)}
                      className="tw:min-h-[38px] tw:cursor-pointer tw:rounded-full tw:border-0 tw:bg-[#0d4640] tw:px-4 tw:py-2 tw:text-[14px] tw:font-semibold tw:text-white tw:transition-colors tw:hover:bg-[#145b53]"
                      style={SMALL_BTN}
                    >
                      {cur < total ? tg('next') : tg('restart')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right: sample screen in an illustration frame, or custom content + do/avoid / note for the active step */}
      <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-3.5 tw:lg:sticky tw:lg:top-28">{aside}</div>
    </div>
  );
}
