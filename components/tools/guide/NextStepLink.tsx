'use client';

import type { ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { track } from '@/lib/analytics';
import type { ToolSlug } from '@/lib/tools';

/** Card of the "next steps" block at the bottom of a tool page. GA: `tool_click`, with the page it was clicked on. */
export default function NextStepLink({ from, to, className, children }: { from: ToolSlug; to: ToolSlug; className: string; children: ReactNode }) {
  const locale = useLocale();
  return (
    <Link href={`/tools/${to}`} className={className} onClick={() => track('tool_click', { tool_name: to, tool_location: 'next_step', from_tool: from, tool_language: locale })}>
      {children}
    </Link>
  );
}
