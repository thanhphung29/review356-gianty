'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { track } from '@/lib/analytics';
import type { ToolSlug } from '@/lib/tools';

type Info = { tool: ToolSlug; titles: string[] };

const StepInfo = createContext<Info | null>(null);

/** Which tool the steps inside belong to, and their Vietnamese titles (GA reports: one step = one row in any language). */
export function StepTracking({ tool, titles, children }: Info & { children: ReactNode }) {
  return <StepInfo value={{ tool, titles }}>{children}</StepInfo>;
}

/** GA `step_click`. `action`: the step itself in the stepper / list, or the "Next" / "Start over" button of a step. */
export function useTrackStep() {
  const info = useContext(StepInfo);
  const locale = useLocale();
  return (step: number, action: 'step' | 'next' | 'restart') => {
    if (!info) return;
    track('step_click', { tool_name: info.tool, step_number: String(step), step_title: info.titles[step - 1] ?? '', step_action: action, tool_language: locale });
  };
}
