'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import type { ToolSlug } from '@/lib/tools';

type Info = { tool: ToolSlug; titles: string[]; chips: string[] };

const StepInfo = createContext<Info | null>(null);

/** Number of the step currently open, set by <GuideSteps> for whatever it renders. */
export const CurrentStep = createContext<number | null>(null);

/** GA params of the open step (empty outside the steps). */
export function useStepParams(): Record<string, string> {
  const info = useContext(StepInfo);
  const step = useContext(CurrentStep);
  return info && step ? { step_number: String(step), step_title: info.titles[step - 1] ?? '' } : {};
}

/** Which tool the page inside is about, and the Vietnamese texts of its steps and suggested questions (GA reports: one row in any language). */
export function StepTracking({ tool, titles, chips, children }: Info & { children: ReactNode }) {
  return <StepInfo value={{ tool, titles, chips }}>{children}</StepInfo>;
}

/** GA params of an "Ask AI" click: the tool, the language and the step or suggested question (1-based) it came from. */
export function useAskParams() {
  const info = useContext(StepInfo);
  const locale = useLocale();
  return ({ step, chip }: { step?: number; chip?: number } = {}): Record<string, string> => ({
    ...(info && { tool_name: info.tool }),
    ...(info && step ? { step_number: String(step), step_title: info.titles[step - 1] ?? '' } : {}),
    ...(info && chip ? { chip_number: String(chip), chip_title: info.chips[chip - 1] ?? '' } : {}),
    tool_language: locale,
  });
}

/**
 * GA `step_click`. `action`: the step itself in the stepper / list, or the "Next" / "Start over" button of a step.
 * `form`: the step being left has a form ("Next" / "Start over" only) and whether the visitor changed it.
 */
export function useTrackStep() {
  const info = useContext(StepInfo);
  const locale = useLocale();
  return (step: number, action: 'step' | 'next' | 'restart', form?: { step: number; changed: boolean }) => {
    if (!info) return;
    track('step_click', {
      tool_name: info.tool,
      step_number: String(step),
      step_title: info.titles[step - 1] ?? '',
      step_action: action,
      ...(form && { form_step: String(form.step), form_changed: String(form.changed) }),
      tool_language: locale,
    });
  };
}
