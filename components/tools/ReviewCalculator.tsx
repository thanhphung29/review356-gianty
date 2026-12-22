'use client';

import { Fragment, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { mixSum, reviewPlan } from '@/lib/review-plan';
import { inputClass } from './ui';
import StarText, { Star } from './StarText';

const STARS = [5, 4, 3, 2, 1];
const COLORS = ['#e3a73c', '#8fc7b5', '#cfe3dc', '#f7b4a8', '#e55942'];
/** Stars in the colour of the text around them (gold elsewhere on the site). */
const STAR = 'tw:text-current!';
const FONT = 'var(--font-be-vietnam-pro), sans-serif';
// Inline: the legacy unlayered rule button,input{font:inherit} beats Tailwind's font utilities.
const BIG_INPUT: CSSProperties = { fontSize: 20, fontWeight: 600 };
const SMALL_BTN: CSSProperties = { fontFamily: FONT, fontSize: 13, fontWeight: 600 };
const smallBtn =
  'tw:min-h-9 tw:shrink-0 tw:cursor-pointer tw:rounded-full tw:border tw:border-solid tw:border-[#b5d3c9] tw:bg-white tw:px-3.5 tw:py-1.5 tw:text-[#0d4640] tw:transition-colors tw:hover:bg-[#f2f8f5]';

/** Rating typed by hand: "4,25" → "4.2", at most 5. */
function cleanRating(raw: string) {
  const [int, dec] = raw
    .replace(',', '.')
    .replace(/[^0-9.]/g, '')
    .split('.');
  const v = int.slice(0, 1) + (dec === undefined ? '' : `.${dec.slice(0, 1)}`);
  return parseFloat(v) > 5 ? '5' : v;
}
const cleanInt = (raw: string, max: number) => {
  const v = raw.replace(/\D/g, '').slice(0, 6);
  return v && Number(v) > max ? String(max) : v;
};
const toNumber = (v: string) => (v === '' ? NaN : Number(v));

function NumberField({
  label,
  hint,
  hintColor = '#475467',
  suffix,
  ...input
}: {
  label: string;
  hint: string;
  hintColor?: string;
  /** unit shown inside the field, after the value (e.g. %) */
  suffix?: string;
  value: string;
  inputMode: 'decimal' | 'numeric';
  onChange: (v: string) => void;
  onBlur?: () => void;
}) {
  const id = useId();
  return (
    <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1.5">
      <label htmlFor={id} className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">
        {label}
      </label>
      {suffix ? (
        <span className="tw:flex tw:items-center tw:gap-1.5 tw:rounded-xl tw:border tw:border-solid tw:border-[#0d464033] tw:bg-white tw:px-3.5 tw:transition tw:focus-within:border-[#0d4640] tw:focus-within:ring-2 tw:focus-within:ring-[#0d46401f]">
          <input
            {...input}
            id={id}
            aria-describedby={`${id}-hint`}
            autoComplete="off"
            onChange={(e) => input.onChange(e.target.value)}
            className="tw:w-full tw:min-w-0 tw:border-0 tw:bg-transparent tw:px-0 tw:py-2.5 tw:text-[#17231f] tw:outline-none"
            style={BIG_INPUT}
          />
          <span aria-hidden="true" className="tw:text-[16px] tw:text-[#475467]">
            {suffix}
          </span>
        </span>
      ) : (
        <input
          {...input}
          id={id}
          aria-describedby={`${id}-hint`}
          autoComplete="off"
          onChange={(e) => input.onChange(e.target.value)}
          className={inputClass}
          style={BIG_INPUT}
        />
      )}
      <span id={`${id}-hint`} className={`tw:text-[12px] tw:leading-snug ${hintColor === '#475467' ? '' : 'tw:font-semibold'}`} style={{ color: hintColor }}>
        {hint}
      </span>
    </div>
  );
}

function GroupTitle({ color, children }: { color: string; children: ReactNode }) {
  return (
    <h3 className="tw:m-0 tw:flex tw:items-center tw:gap-2 tw:text-[15px] tw:font-bold tw:text-[#101828]">
      <span aria-hidden="true" className="tw:size-2 tw:rounded-full" style={{ background: color }} />
      {children}
    </h3>
  );
}

/** Percentage typed by hand: "2,55" → "2.5", at most 100. */
function cleanPercent(raw: string) {
  const [int, dec] = raw
    .replace(',', '.')
    .replace(/[^0-9.]/g, '')
    .split('.');
  const v = int.slice(0, 3) + (dec === undefined ? '' : `.${dec.slice(0, 1)}`);
  return parseFloat(v) > 100 ? '100' : v;
}

/** Review rates compared under the main estimate (%). */
const SCENARIOS = [5, 10, 25];

/**
 * "How long will it take?": days to collect the new reviews from the calculator above, from customers per day
 * × the share who leave a review. `need` = new reviews needed (null when the calculator has no valid plan).
 */
function ReviewTimeline({ need }: { need: number | null }) {
  const t = useTranslations('tools.calculator.when');
  const locale = useLocale();
  const intl = locale === 'jp' ? 'ja' : locale;
  const [perDay, setPerDay] = useState('50');
  const [rate, setRate] = useState('3');
  // today, fixed for the life of the component (the expected date doesn't move while typing)
  const [today] = useState(() => new Date());

  const customers = toNumber(perDay);
  const pct = toNumber(rate);
  const daysFor = (r: number) => Math.ceil((need ?? 0) / ((customers * r) / 100) - 1e-9);
  const ready = need !== null && need > 0 && customers >= 1 && pct > 0;
  const days = ready ? daysFor(pct) : 0;

  let note = t('note.invalid');
  if (need === 0) note = t('note.done');
  else if (need !== null) note = t(ready ? 'note.ok' : 'note.input');

  /** "12 ngày" under a week, else "khoảng 1 tháng 2 tuần" (30-day months, weeks rounded). */
  const duration = (d: number) => {
    if (d < 7) return t('duration.days', { d });
    let m = Math.floor(d / 30);
    let w = Math.round((d - m * 30) / 7);
    if (w === 4) {
      m += 1;
      w = 0;
    }
    return m && w ? t('duration.monthsWeeks', { m, w }) : m ? t('duration.months', { m }) : t('duration.weeks', { w });
  };
  const date = new Date(today);
  date.setDate(date.getDate() + days);

  return (
    <section id="when" aria-labelledby="when-title" className="tw:flex tw:scroll-mt-24 tw:flex-col tw:gap-5">
      <div className="tw:flex tw:flex-col tw:gap-1.5">
        <h2 id="when-title" className="tw:m-0 tw:text-[24px] tw:leading-tight tw:font-bold tw:tracking-[-0.02em] tw:text-[#101828]">
          {t('title')}
        </h2>
        <p className="tw:m-0 tw:text-[15px] tw:leading-[1.6] tw:text-[#475467]">{t('text')}</p>
      </div>

      <div className="tw:grid tw:items-start tw:gap-8 tw:lg:grid-cols-2 tw:*:min-w-0">
        {/* Inputs */}
        <div className="tw:flex tw:flex-col tw:gap-4 tw:rounded-[18px] tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-white tw:p-5 tw:sm:p-6">
          <div className="tw:grid tw:grid-cols-2 tw:gap-3">
            <NumberField label={t('perDay')} hint={t('perDayHint')} inputMode="numeric" value={perDay} onChange={(v) => setPerDay(cleanInt(v, 99999))} />
            <NumberField label={t('rate')} hint={t('rateHint')} inputMode="decimal" suffix="%" value={rate} onChange={(v) => setRate(cleanPercent(v))} />
          </div>
          <p className="tw:m-0 tw:rounded-[10px] tw:bg-[#f5f7fb] tw:px-3 tw:py-2.5 tw:text-[13px] tw:leading-[1.55] tw:text-[#475467]">
            {t.rich('assume', {
              link: (c) => (
                <Link href="/tools/tracking-link" className="tw:font-semibold tw:text-[#0d4640]! tw:underline! tw:underline-offset-[3px]">
                  {c}
                </Link>
              ),
            })}
          </p>
        </div>

        {/* Result */}
        <div aria-live="polite" className="tw:flex tw:flex-col tw:gap-4 tw:rounded-[18px] tw:bg-[#0d4640] tw:p-5 tw:text-white tw:sm:p-[26px]">
          <span className="tw:text-[13px] tw:font-bold tw:tracking-[0.6px] tw:text-[#cfe3dc] tw:uppercase">{t('label')}</span>
          {ready && (
            <>
              <div className="tw:flex tw:flex-wrap tw:items-baseline tw:gap-x-3 tw:gap-y-1">
                {t.rich('days', {
                  n: days,
                  pre: (c) => <span className="tw:text-[17px] tw:text-[#cfe3dc]">{c}</span>,
                  num: (c) => <span className="tw:text-[48px] tw:leading-none tw:font-bold tw:text-[#e3a73c] tw:tabular-nums tw:sm:text-[56px]">{c}</span>,
                  post: (c) => <span className="tw:text-[19px] tw:font-semibold">{c}</span>,
                })}
              </div>
              {/* the date is "today + days": server and browser may disagree around midnight */}
              <p className="tw:m-0 tw:text-[15px] tw:leading-[1.6] tw:text-[#cfe3dc]" suppressHydrationWarning>
                {t('long', {
                  perDay: new Intl.NumberFormat(intl, { maximumFractionDigits: 2 }).format((customers * pct) / 100),
                  n: need,
                  duration: duration(days),
                  date: new Intl.DateTimeFormat(intl, { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date),
                })}
              </p>
              <div className="tw:flex tw:flex-col tw:gap-2 tw:rounded-[14px] tw:bg-white/6 tw:p-3.5">
                <span className="tw:text-[14px] tw:font-semibold">{t('scenTitle')}</span>
                <ul className="tw:m-0 tw:flex tw:list-none tw:flex-col tw:gap-1.5 tw:p-0">
                  {SCENARIOS.map((r) => (
                    <li
                      key={r}
                      aria-current={r === pct ? 'true' : undefined}
                      className={`tw:flex tw:justify-between tw:gap-2.5 tw:rounded-lg tw:px-2.5 tw:py-1.5 tw:text-[14px] ${r === pct ? 'tw:bg-[#e3a73c]/28' : 'tw:bg-white/6'}`}
                    >
                      <span>{t('scenRate', { rate: r })}</span>
                      <span className="tw:shrink-0 tw:font-semibold tw:tabular-nums">{t('scenDays', { n: daysFor(r) })}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          <p className="tw:m-0 tw:text-[14px] tw:leading-[1.6] tw:text-[#cfe3dc]">{note}</p>
        </div>
      </div>
      <p className="tw:m-0 tw:text-[12px] tw:leading-[1.55] tw:text-[#475467]">{t('method')}</p>
    </section>
  );
}

const Divider = () => <div className="tw:h-0" style={{ borderTop: '1px dashed #d9dee5' }} />;

/** How many new reviews, with which star mix, lift the rating to the target (live; maths in lib/review-plan.ts). */
export default function ReviewCalculator() {
  const t = useTranslations('tools.calculator');
  const [current, setCurrent] = useState('4.2');
  const [count, setCount] = useState('120');
  const [target, setTarget] = useState('4.5');
  /** null = filled in automatically with the minimum */
  const [targetCount, setTargetCount] = useState<string | null>('300');
  /** null = suggested mix */
  const [customMix, setCustomMix] = useState<string[] | null>(null);
  const [editing, setEditing] = useState(false);

  const tgt = toNumber(target);
  const plan = reviewPlan({
    current: toNumber(current),
    count: toNumber(count),
    target: tgt,
    targetCount: targetCount ? Number(targetCount) : null,
    mix: customMix && customMix.map(Number),
  });
  const mix = plan.status === 'invalid' ? null : plan.mix;
  const minTotal = plan.status === 'invalid' ? null : plan.minTotal;
  const ok = plan.status === 'plan' || plan.status === 'done';
  const belowMin = minTotal !== null && !!targetCount && Number(targetCount) < minTotal;
  const custom = customMix !== null;

  // The minimum depends on these three: go back to filling it in automatically.
  const change = (set: (v: string) => void) => (v: string) => {
    set(v);
    setTargetCount(null);
  };

  let minHint = t('min.empty');
  let minColor = '#475467';
  if (minTotal !== null) {
    minHint = t(belowMin ? 'min.below' : 'min.ok', { min: minTotal, target: tgt.toFixed(1) });
    minColor = belowMin ? '#b42318' : '#067647';
  } else if (plan.status === 'unreachable' || plan.status === 'badSum') {
    minHint = t(`min.${plan.status}`);
    minColor = '#b42318';
  }

  let badge = t('badge.invalid');
  let badgeBg = '#d0d5dd';
  let explain = t('explain.invalid');
  if (plan.status === 'badSum') {
    badge = t('badge.badSum');
    badgeBg = '#f7b4a8';
    explain = t('explain.badSum', { sum: mixSum(plan.mix) });
  } else if (plan.status === 'unreachable' || plan.status === 'drops') {
    badge = t('badge.unreachable');
    badgeBg = '#f7b4a8';
    explain =
      plan.status === 'drops'
        ? t('explain.drops', { n: plan.added, avg: plan.mixAverage.toFixed(2), target: tgt.toFixed(1) })
        : tgt >= 5
          ? t('explain.five')
          : t('explain.unreachable', { avg: plan.mixAverage.toFixed(2), needed: plan.needed.toFixed(2), target: tgt.toFixed(1) });
  } else if (plan.status === 'done') {
    badge = t('badge.done');
    badgeBg = '#abefc6';
    explain = t('explain.done');
  } else if (plan.status === 'plan') {
    badge = t(custom ? 'badge.custom' : plan.hard ? 'badge.hard' : 'badge.easy');
    badgeBg = plan.hard ? '#f7b4a8' : '#e3a73c';
    explain = t(custom ? 'explain.custom' : plan.extra ? 'explain.extra' : 'explain.easy');
    if (plan.hard) explain += ` ${t('explain.hard')}`;
  }

  const mixValues = customMix ?? (mix ? mix.map(String) : STARS.map(() => ''));
  const sum = mixSum(mixValues.map(Number));
  const parts = STARS.map((stars, i) => ({ stars, pct: Number(mixValues[i]), color: COLORS[i] })).filter((p) => p.pct > 0);

  return (
    <div className="tw:flex tw:flex-col tw:gap-14 tw:md:gap-16">
      <div className="tw:grid tw:items-start tw:gap-8 tw:lg:grid-cols-2 tw:*:min-w-0">
        {/* Inputs */}
        <div className="tw:flex tw:flex-col tw:gap-[22px] tw:rounded-[18px] tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-white tw:p-5 tw:sm:p-6">
          <div role="group" aria-label={t('now')} className="tw:flex tw:flex-col tw:gap-2.5">
            <GroupTitle color="#98a2b3">{t('now')}</GroupTitle>
            <div className="tw:grid tw:grid-cols-2 tw:gap-3">
              <NumberField
                label={t('rating')}
                hint={t('ratingHint')}
                inputMode="decimal"
                value={current}
                onChange={(v) => change(setCurrent)(cleanRating(v))}
              />
              <NumberField label={t('count')} hint={t('countHint')} inputMode="numeric" value={count} onChange={(v) => change(setCount)(cleanInt(v, 999999))} />
            </div>
          </div>
          <Divider />
          <div role="group" aria-label={t('goal')} className="tw:flex tw:flex-col tw:gap-2.5">
            <GroupTitle color="#e3a73c">{t('goal')}</GroupTitle>
            <div className="tw:grid tw:grid-cols-2 tw:gap-3">
              <NumberField label={t('rating')} hint={t('ratingHint')} inputMode="decimal" value={target} onChange={(v) => change(setTarget)(cleanRating(v))} />
              <NumberField
                label={t('count')}
                hint={minHint}
                hintColor={minColor}
                inputMode="numeric"
                value={targetCount ?? (minTotal === null ? '' : String(minTotal))}
                onChange={(v) => setTargetCount(cleanInt(v, 999999))}
                onBlur={() => (!targetCount || belowMin) && setTargetCount(null)}
              />
            </div>
          </div>
          <Divider />
          <div className="tw:flex tw:flex-col tw:gap-2.5">
            <div className="tw:flex tw:items-center tw:justify-between tw:gap-2.5">
              <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-0.5">
                <GroupTitle color="#0d4640">{t('mix.title')}</GroupTitle>
                <span className="tw:text-[13px] tw:text-[#475467]">
                  {parts.length > 0 && (
                    <>
                      {t(custom ? 'mix.custom' : 'mix.suggested')}{' '}
                      {parts.map((p, i) => (
                        <Fragment key={p.stars}>
                          {i > 0 && ' · '}
                          <span className="tw:whitespace-nowrap">
                            {p.pct}% {p.stars}
                            <Star className={STAR} />
                          </span>
                        </Fragment>
                      ))}
                    </>
                  )}
                </span>
              </div>
              <button
                type="button"
                aria-expanded={editing}
                aria-controls="mix-editor"
                onClick={() => setEditing(!editing)}
                className={smallBtn}
                style={SMALL_BTN}
              >
                {t(editing ? 'mix.collapse' : 'mix.edit')}
              </button>
            </div>
            {editing && (
              <div id="mix-editor" className="tw:flex tw:flex-col tw:gap-2.5 tw:rounded-xl tw:bg-[#f5f7fb] tw:p-3">
                <p className="tw:m-0 tw:text-[13px] tw:leading-normal tw:text-[#344054]">{t('mix.help')}</p>
                <div className="tw:grid tw:grid-cols-5 tw:gap-1.5 tw:sm:gap-2">
                  {STARS.map((stars, i) => (
                    <label key={stars} className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1">
                      <span className="tw:text-center tw:text-[13px] tw:font-bold tw:text-[#344054]" aria-hidden="true">
                        {stars}
                        <Star className={STAR} />
                      </span>
                      <span className="tw:flex tw:items-center tw:rounded-[10px] tw:border tw:border-solid tw:border-[#d0d5dd] tw:bg-white tw:px-1.5 tw:focus-within:border-[#0d4640] tw:focus-within:ring-2 tw:focus-within:ring-[#0d46401f]">
                        <input
                          inputMode="numeric"
                          autoComplete="off"
                          aria-label={t('mix.aria', { stars })}
                          value={mixValues[i]}
                          onChange={(e) => setCustomMix(mixValues.map((v, j) => (j === i ? cleanInt(e.target.value, 100) : v)))}
                          className="tw:w-full tw:min-w-0 tw:border-0 tw:bg-transparent tw:px-0 tw:py-2 tw:text-center tw:text-[#101828] tw:outline-none"
                          style={{ fontSize: 16, fontWeight: 600 }}
                        />
                        <span aria-hidden="true" className="tw:text-[12px] tw:text-[#475467]">
                          %
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                <div className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2">
                  <span className="tw:text-[13px] tw:font-semibold" style={{ color: sum === 100 ? '#067647' : '#b42318' }}>
                    {t('mix.sum', { sum })}
                  </span>
                  <button
                    type="button"
                    disabled={!custom}
                    onClick={() => setCustomMix(null)}
                    className={`${smallBtn} tw:disabled:cursor-default tw:disabled:opacity-40`}
                    style={SMALL_BTN}
                  >
                    {t('mix.reset')}
                  </button>
                </div>
                <p className="tw:m-0 tw:text-[12px] tw:leading-normal tw:text-[#475467]">{t('mix.note')}</p>
              </div>
            )}
          </div>
          <p className="tw:m-0 tw:rounded-[10px] tw:bg-[#f5f7fb] tw:px-3 tw:py-2.5 tw:text-[13px] tw:leading-[1.55] tw:text-[#475467]">{t('autoNote')}</p>
        </div>

        {/* Result */}
        <div className="tw:flex tw:flex-col tw:gap-3.5 tw:lg:sticky tw:lg:top-28">
          <div aria-live="polite" className="tw:flex tw:flex-col tw:gap-[18px] tw:rounded-[18px] tw:bg-[#0d4640] tw:p-5 tw:text-white tw:sm:p-[26px]">
            <div className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2.5">
              <span className="tw:text-[13px] tw:font-bold tw:tracking-[0.6px] tw:text-[#cfe3dc] tw:uppercase">{t('result.label')}</span>
              <span className="tw:rounded-full tw:px-2.5 tw:py-1 tw:text-[12px] tw:font-bold tw:text-[#101828]" style={{ background: badgeBg }}>
                {badge}
              </span>
            </div>

            {ok && (
              <>
                <div className="tw:flex tw:flex-wrap tw:items-baseline tw:gap-x-3 tw:gap-y-1">
                  {t.rich('result.need', {
                    n: plan.added,
                    pre: (c) => <span className="tw:text-[17px] tw:text-[#cfe3dc]">{c}</span>,
                    num: (c) => <span className="tw:text-[48px] tw:leading-none tw:font-bold tw:text-[#e3a73c] tw:tabular-nums tw:sm:text-[60px]">{c}</span>,
                    post: (c) => <span className="tw:text-[19px] tw:font-semibold">{c}</span>,
                  })}
                </div>

                {plan.added > 0 && (
                  <div className="tw:flex tw:flex-col tw:gap-2.5 tw:rounded-[14px] tw:bg-white/6 tw:p-3.5">
                    <span className="tw:text-[14px] tw:font-semibold">{t(custom ? 'result.mixCustom' : 'result.mixSuggested')}</span>
                    <div className="tw:flex tw:h-3.5 tw:overflow-hidden tw:rounded-full tw:bg-white/10" aria-hidden="true">
                      {parts.map((p) => (
                        <div key={p.stars} className="tw:transition-[width] tw:duration-300" style={{ width: `${p.pct}%`, background: p.color }} />
                      ))}
                    </div>
                    <ul className="tw:m-0 tw:flex tw:list-none tw:flex-wrap tw:gap-x-3.5 tw:gap-y-1.5 tw:p-0 tw:text-[13px]">
                      {parts.map((p) => (
                        <li key={p.stars} className="tw:inline-flex tw:items-center tw:gap-1.5">
                          <span aria-hidden="true" className="tw:size-2.5 tw:rounded-[3px]" style={{ background: p.color }} />
                          <span>
                            {p.stars}
                            <Star className={STAR} /> {p.pct}% (~{Math.round((plan.added * p.pct) / 100)})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="tw:grid tw:grid-cols-2 tw:gap-3 tw:*:min-w-0">
                  <div className="tw:flex tw:flex-col tw:gap-1 tw:rounded-xl tw:bg-white/8 tw:p-3.5">
                    <span className="tw:text-[13px] tw:text-[#cfe3dc]">{t('result.before')}</span>
                    <span className="tw:text-[22px] tw:font-bold">
                      {Number(current).toFixed(1)} <Star className={STAR} />
                    </span>
                    <span className="tw:text-[13px] tw:text-[#cfe3dc]">{t('result.reviews', { n: Number(count) })}</span>
                  </div>
                  <div className="tw:flex tw:flex-col tw:gap-1 tw:rounded-xl tw:border tw:border-solid tw:border-[#e3a73c] tw:bg-white/8 tw:p-3.5">
                    <span className="tw:text-[13px] tw:text-[#cfe3dc]">{t('result.after')}</span>
                    <span className="tw:text-[22px] tw:font-bold">
                      {plan.shown.toFixed(1)} <Star className={STAR} />
                    </span>
                    <span className="tw:text-[13px] tw:text-[#cfe3dc]">{t('result.afterText', { n: plan.total, avg: plan.average.toFixed(2) })}</span>
                  </div>
                </div>
              </>
            )}

            <p className="tw:m-0 tw:text-[14px] tw:leading-[1.6] tw:text-[#cfe3dc]">
              {/* "5★" / "★5" stay on one line */}
              {explain.split(/(\d★|★\d)/).map((part, i) => (
                <span key={i} className={i % 2 ? 'tw:whitespace-nowrap' : undefined}>
                  <StarText text={part} starClassName={STAR} />
                </span>
              ))}
            </p>
          </div>
          <p className="tw:m-0 tw:text-[12px] tw:leading-[1.55] tw:text-[#475467]">{t('method')}</p>
        </div>
      </div>

      <ReviewTimeline need={ok ? plan.added : null} />
    </div>
  );
}
