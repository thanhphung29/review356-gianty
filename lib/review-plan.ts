/** Share (%) of 5★, 4★, 3★, 2★, 1★ among the new reviews. */
export type StarMix = number[];

/** Suggested mixes, from the easiest to reach to all 5★. */
const LADDER: StarMix[] = [
  [60, 20, 10, 5, 5],
  [65, 20, 8, 4, 3],
  [70, 18, 6, 3, 3],
  [75, 15, 5, 3, 2],
  [80, 10, 5, 3, 2],
  [85, 10, 3, 1, 1],
  [90, 7, 2, 1, 0],
  [95, 5, 0, 0, 0],
  [100, 0, 0, 0, 0],
];
const EPS = 1e-9;

export const mixSum = (mix: StarMix) => mix.reduce((a, b) => a + b, 0);
const mixAverage = (mix: StarMix) => {
  const sum = mixSum(mix);
  return sum > 0 ? mix.reduce((a, p, i) => a + p * (5 - i), 0) / sum : 0;
};

export type ReviewPlanInput = {
  current: number;
  count: number;
  target: number;
  /** total number of reviews aimed at; null = the minimum */
  targetCount: number | null;
  /** star mix set by the user; null = suggest one */
  mix: StarMix | null;
};

export type ReviewPlan =
  | { status: 'invalid' }
  /** the user's mix doesn't add up to 100% */
  | { status: 'badSum'; mix: StarMix; minTotal: null }
  /** this mix never reaches the target (or pulls a rating that already meets it below the target) */
  | { status: 'unreachable' | 'drops'; mix: StarMix; minTotal: number | null; mixAverage: number; needed: number; added: number }
  | {
      status: 'done' | 'plan';
      mix: StarMix;
      minTotal: number;
      /** new reviews, total and average afterwards */
      added: number;
      total: number;
      average: number;
      /** average as Google would show it (1 decimal) */
      shown: number;
      /** practically only 5★ reviews would do */
      hard: boolean;
      /** aiming at more reviews than the minimum */
      extra: boolean;
    };

/**
 * New reviews (and star mix) needed to lift a rating to `target`.
 * Google shows 1 decimal, so an average of target − 0.05 is taken as enough (4.45 → 4.5). An estimate: the current
 * rating is itself rounded and Google doesn't publish how it rounds.
 */
export function reviewPlan({ current, count, target, targetCount, mix: custom }: ReviewPlanInput): ReviewPlan {
  const inRange = (v: number) => v >= 1 && v <= 5;
  if (!inRange(current) || !inRange(target) || !(count >= 1)) return { status: 'invalid' };
  if (custom && Math.abs(mixSum(custom) - 100) > 0.01) return { status: 'badSum', mix: custom, minTotal: null };

  const needed = Math.round((target - 0.05) * 1000) / 1000;
  const reached = current >= needed;
  const averageWith = (mix: StarMix, added: number) => (current * count + mixAverage(mix) * added) / (count + added);
  const newReviews = (mix: StarMix) => {
    if (reached) return 0;
    const avg = mixAverage(mix);
    return avg <= needed + EPS ? Infinity : Math.ceil(((needed - current) * count) / (avg - needed) - EPS);
  };
  /** Easiest mix that needs at most `gap` new reviews, or at most twice the best case. */
  const suggest = (gap: number) => {
    const limit = Math.max(gap, 2 * newReviews(LADDER[LADDER.length - 1]));
    return LADDER.find((m) => newReviews(m) <= limit && averageWith(m, Math.max(gap, newReviews(m))) >= needed - EPS) ?? LADDER[LADDER.length - 1];
  };

  const min = newReviews(custom ?? suggest(0));
  if (!Number.isFinite(min)) return { status: 'unreachable', mix: custom!, minTotal: null, mixAverage: mixAverage(custom!), needed, added: 0 };

  const minTotal = count + min;
  const gap = Math.max(targetCount ?? minTotal, minTotal) - count;
  const mix = custom ?? suggest(gap);
  const added = Math.max(newReviews(mix), gap);
  const average = averageWith(mix, added);
  if (average < needed - EPS) return { status: 'drops', mix, minTotal, mixAverage: mixAverage(mix), needed, added };

  return {
    status: added === 0 ? 'done' : 'plan',
    mix,
    minTotal,
    added,
    total: count + added,
    average,
    shown: Math.round(average * 10 + EPS) / 10,
    hard: mix[0] >= 95,
    extra: gap > min,
  };
}
