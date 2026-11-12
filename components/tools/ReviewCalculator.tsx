'use client';

import { Children, Fragment, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowTrendUp, faCircleCheck, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import { Field, TextInput } from './ui';
import StarText, { Star } from './StarText';

const num = (v: string) => Number(v.replace(',', '.'));

/** Result card colours: teal for an answer, coral for input/impossible errors. */
const TONES = {
  ok: {
    card: 'tw:border-[#0d464024] tw:bg-[linear-gradient(150deg,#e5f0ec_0%,#f3f8f6_55%,#ffffff_100%)] tw:shadow-[0_16px_40px_rgba(13,70,64,.08)]',
    blob: 'tw:bg-[#0d46400f]',
    badge: 'tw:bg-[#0d4640]',
    label: 'tw:text-[#0d4640]',
    text: 'tw:text-[#0d4640]',
  },
  error: {
    card: 'tw:border-[#cf493430] tw:bg-[linear-gradient(150deg,#fbeeeb_0%,#fdf6f4_55%,#ffffff_100%)] tw:shadow-[0_16px_40px_rgba(207,73,52,.08)]',
    blob: 'tw:bg-[#cf493412]',
    badge: 'tw:bg-[#cf4934]',
    label: 'tw:text-[#ba493b]',
    text: 'tw:text-[#ba493b]',
  },
} as const;

/** Swap "★" for the Font Awesome star in the plain-text parts of a (rich) message; elements pass through. */
const stars_ = (node: ReactNode) =>
  Children.map(node, (c, i) => (typeof c === 'string' ? <Fragment key={i}><StarText text={c} /></Fragment> : c));

/** How many new reviews of `stars` stars are needed to lift the average from `current` to `target`. */
export function reviewsNeeded(current: number, count: number, target: number, stars: number) {
  if (current >= target) return 0;
  if (stars <= target) return Infinity;
  return Math.ceil((target * count - current * count) / (stars - target) - 1e-9);
}

export default function ReviewCalculator() {
  const t = useTranslations('tools.calculator');
  const [current, setCurrent] = useState('4.2');
  const [count, setCount] = useState('120');
  const [target, setTarget] = useState('4.5');
  const [stars, setStars] = useState(5);
  const [displayed, setDisplayed] = useState(true);

  const cur = num(current);
  const n = Math.round(num(count));
  const tgt = num(target);
  const valid = cur >= 1 && cur <= 5 && tgt >= 1 && tgt <= 5 && n > 0;
  // Google shows the average rounded to 1 decimal: 4.45 already displays as 4.5.
  const needed = displayed ? Math.round((tgt - 0.05) * 1000) / 1000 : tgt;
  const result = valid ? reviewsNeeded(cur, n, needed, stars) : NaN;
  const avgAfter = Number.isFinite(result) ? (cur * n + stars * result) / (n + result) : NaN;

  let message: ReactNode;
  let tone: keyof typeof TONES = 'ok';
  let icon = faArrowTrendUp;
  if (!valid) {
    message = <StarText text={t('invalid')} />;
    tone = 'error';
    icon = faTriangleExclamation;
  } else if (result === 0) {
    message = <StarText text={t('already')} />;
    icon = faCircleCheck;
  } else if (!Number.isFinite(result)) {
    message = <StarText text={t('impossible', { target, stars })} />;
    tone = 'error';
    icon = faTriangleExclamation;
  } else
    // <hl> = the "55 reviews 5★" phrase (gold highlighter stroke), <num> = the count itself (larger, coral).
    message = t.rich('result', {
      n: result,
      stars,
      hl: (chunks) => (
        <strong className="tw:box-decoration-clone tw:bg-[linear-gradient(transparent_60%,#f6d58a_60%,#f6d58a_92%,transparent_92%)] tw:px-[.12em] tw:font-extrabold">
          {stars_(chunks)}
        </strong>
      ),
      num: (chunks) => <span className="tw:text-[1.55em] tw:leading-none tw:tabular-nums tw:text-[#cf4934]">{chunks}</span>,
    });

  return (
    <div className="tw:grid tw:gap-6 tw:md:grid-cols-2 tw:*:min-w-0">
      {/*
        Container query, not a viewport breakpoint: 2 columns only when this column itself is ≥ 28rem (each field
        ≥ ~216px, room for the 3 star buttons and a one-line label). On phones and in the narrow left half on
        tablets the fields stack, so "Điểm mục tiêu" and "Số sao của đánh giá mới" each get a full row.
      */}
      <div className="tw:@container">
      <div className="tw:grid tw:grid-cols-1 tw:gap-4 tw:@md:grid-cols-2 tw:*:min-w-0">
        <Field label={t('current')}>
          <TextInput inputMode="decimal" value={current} onChange={(e) => setCurrent(e.target.value)} />
        </Field>
        <Field label={t('count')}>
          <TextInput inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} />
        </Field>
        <Field label={t('target')}>
          <TextInput inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} />
        </Field>
        <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1.5">
          <span className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]" id="new-stars-label">
            {t('newStars')}
          </span>
          <div role="radiogroup" aria-labelledby="new-stars-label" className="tw:flex tw:gap-1.5">
            {[5, 4, 3].map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={stars === s}
                onClick={() => setStars(s)}
                className={`tw:flex tw:min-w-0 tw:flex-1 tw:cursor-pointer tw:items-center tw:justify-center tw:gap-0.5 tw:rounded-xl tw:border tw:px-1 tw:py-2.5 tw:text-[14px] tw:font-bold ${
                  stars === s ? 'tw:border-[#0d4640] tw:bg-[#0d4640] tw:text-white' : 'tw:border-[#0d464033] tw:bg-white tw:text-[#17231f]'
                }`}
              >
                {s}
                <Star />
              </button>
            ))}
          </div>
        </div>
        {/* Toggle switch: a real (visually hidden) checkbox drives the track/knob via peer-* variants. */}
        <label className="tw:flex tw:cursor-pointer tw:select-none tw:items-center tw:gap-3 tw:rounded-xl tw:border tw:border-[#0d46401a] tw:bg-[#f7f4ed] tw:px-3.5 tw:py-3 tw:text-[13px] tw:font-medium tw:leading-snug tw:text-[#17231f] tw:transition-colors tw:hover:border-[#0d464040] tw:@md:col-span-2">
          <input type="checkbox" className="tw:peer tw:sr-only" checked={displayed} onChange={(e) => setDisplayed(e.target.checked)} />
          <span
            aria-hidden="true"
            className="tw:relative tw:h-6 tw:w-11 tw:shrink-0 tw:rounded-full tw:bg-[#0d464029] tw:transition-colors tw:duration-200 tw:after:absolute tw:after:top-0.5 tw:after:left-0.5 tw:after:h-5 tw:after:w-5 tw:after:rounded-full tw:after:bg-white tw:after:shadow-[0_1px_3px_rgba(13,70,64,.3)] tw:after:transition-transform tw:after:duration-200 tw:peer-checked:bg-[#0d4640] tw:peer-checked:after:translate-x-5 tw:peer-focus-visible:ring-2 tw:peer-focus-visible:ring-[#0d4640] tw:peer-focus-visible:ring-offset-2"
          />
          {t('displayed')}
        </label>
      </div>
      </div>
      {/* Result card: soft gradient + decorative circles (same language as the tools CTA box), an eyebrow with a
          state icon, the message, and the "after" figures as a footer strip. aria-live announces recalculations. */}
      <div
        aria-live="polite"
        className={`tw:relative tw:isolate tw:flex tw:min-h-[220px] tw:flex-col tw:gap-5 tw:overflow-hidden tw:rounded-2xl tw:border tw:p-6 tw:transition-colors tw:duration-300 tw:sm:p-7 ${TONES[tone].card}`}
      >
        <span aria-hidden="true" className={`tw:absolute tw:-top-20 tw:-right-16 tw:-z-10 tw:h-56 tw:w-56 tw:rounded-full ${TONES[tone].blob}`} />
        <span aria-hidden="true" className={`tw:absolute tw:-right-6 tw:-bottom-10 tw:-z-10 tw:h-28 tw:w-28 tw:rounded-full tw:opacity-60 ${TONES[tone].blob}`} />

        <div className="tw:flex tw:items-center tw:gap-2.5">
          <span aria-hidden="true" className={`tw:inline-flex tw:h-8 tw:w-8 tw:items-center tw:justify-center tw:rounded-full tw:text-[14px] tw:text-white ${TONES[tone].badge}`}>
            <FontAwesomeIcon icon={icon} />
          </span>
          <span className={`tw:text-[12px] tw:font-bold tw:uppercase tw:tracking-[.12em] ${TONES[tone].label}`}>{t('resultLabel')}</span>
        </div>

        {/* message + the plain "after" line underneath it (as originally), centred together in the card */}
        <div className="tw:flex tw:flex-1 tw:flex-col tw:justify-center tw:gap-2">
          <p
            className={`tw:m-0 tw:text-[22px] tw:font-extrabold tw:leading-snug tw:sm:text-[24px] ${TONES[tone].text}`}
            style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif' }}
          >
            {stars_(message)}
          </p>
          {Number.isFinite(avgAfter) && result > 0 && (
            <p className="tw:m-0 tw:text-sm tw:text-[#0d4640] tw:opacity-80">{t('after', { total: n + result, avg: avgAfter.toFixed(2) })}</p>
          )}
        </div>
      </div>
    </div>
  );
}
