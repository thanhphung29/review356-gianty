import type { CSSProperties } from 'react';
import StarText from './StarText';

type Step = { title: string; text: string };

/** Alternating --step-color: teal / coral, the two pin colours of the home page steps. */
const STEP_COLORS = ['#0d4640', '#cf4934'];
const stepColor = (i: number) => STEP_COLORS[i % STEP_COLORS.length];

/*
 * Connected steps in the style of the home page "decision steps": a column of numbered map pins on the
 * left, joined by a 2px line (opacity .34) that fades from one pin's --step-color to the next, and a card
 * holding only the step's title and text, with a small triangle pointing at its pin.
 * Geometry: the pin (44px + 6px ring) sits at margin 14px/6px -> its centre is at (28px, 36px) of the row.
 * Every row except the last draws the segment down to the next pin: height = row height + 13px gap.
 */
export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="tw:m-0 tw:flex tw:list-none tw:flex-col tw:gap-[13px] tw:p-0">
      {steps.map((step, i) => (
        <li key={step.title} className="tw:relative tw:flex tw:items-start tw:gap-4" style={{ '--step-color': stepColor(i) } as CSSProperties}>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="tw:absolute tw:top-9 tw:left-[27px] tw:h-[calc(100%+13px)] tw:w-0.5 tw:opacity-[.34]" style={{ background: `linear-gradient(var(--step-color), ${stepColor(i + 1)})` }} />
          )}
          <span
            aria-hidden="true"
            className="tw:relative tw:mt-3.5 tw:ml-1.5 tw:inline-flex tw:h-11 tw:w-11 tw:shrink-0 tw:rotate-[-45deg] tw:items-center tw:justify-center tw:rounded-[50%_50%_50%_0] tw:shadow-[0_0_0_6px_#f7f4ed]"
            style={{ background: 'var(--step-color)' }}
          >
            <span className="tw:rotate-45 tw:text-[15px] tw:font-semibold tw:text-white" style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </span>
          <div className="tw:relative tw:min-w-0 tw:flex-1 tw:rounded-[18px] tw:border tw:border-[#0d46401a] tw:bg-white tw:px-5 tw:py-[18px] tw:shadow-[0_8px_26px_rgba(13,70,64,.055)]">
            {/* Speech-bubble pointer towards the pin: a bordered square rotated 45deg, centred on the pin's y (36px). */}
            <span aria-hidden="true" className="tw:absolute tw:top-[29px] tw:left-[-7.5px] tw:h-3.5 tw:w-3.5 tw:rotate-45 tw:border-b tw:border-l tw:border-[#0d46401a] tw:bg-white" />
            <h3 className="tw:mt-0 tw:mb-1.5 tw:text-[16px] tw:font-bold tw:text-[#17231f] tw:[overflow-wrap:anywhere]">
              <span className="tw:sr-only">{i + 1}. </span>
              <StarText text={step.title} />
            </h3>
            <p className="tw:m-0 tw:text-[15px] tw:leading-relaxed tw:text-[#52615c] tw:[overflow-wrap:anywhere]">
              <StarText text={step.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
