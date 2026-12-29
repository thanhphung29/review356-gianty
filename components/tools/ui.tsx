'use client';

import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';
import { track } from '@/lib/analytics';
import { useStepParams } from './guide/step-tracking';

export const inputClass =
  'tw:w-full tw:min-w-0 tw:rounded-xl tw:border tw:border-[#0d464033] tw:bg-white tw:px-3.5 tw:py-2.5 tw:text-[15px] tw:text-[#17231f] tw:outline-none tw:transition tw:focus:border-[#0d4640] tw:focus:ring-2 tw:focus:ring-[#0d46401f]';

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1.5">
      <span className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{label}</span>
      {children}
      {hint && <span className="tw:text-xs tw:text-[#8a9691]">{hint}</span>}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputClass} />;
}

/** What can be copied, and the tool it belongs to (GA event `tool_copy`). */
const COPY_TOOL = { utm_link: 'tracking-link', review_link: 'tracking-link', schema_code: 'local-business-schema', map_code: 'map-embed' } as const;
export type CopyContent = keyof typeof COPY_TOOL;

/** Copy-to-clipboard button with a short "copied" confirmation. */
export function CopyButton({ text, content }: { text: string; content: CopyContent }) {
  const t = useTranslations('tools');
  const locale = useLocale();
  const stepParams = useStepParams();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          return;
        }
        track('tool_copy', { tool_name: COPY_TOOL[content], copy_content: content, ...stepParams, tool_language: locale });
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1800);
      }}
      aria-live="polite"
      // Same type as the header "Free diagnosis" CTA (.button-small: Be Vietnam Pro 13px/700). Inline because the
      // legacy unlayered rule button{font:inherit} beats Tailwind's font utilities.
      style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 13, fontWeight: 700 }}
      className={`tw:inline-flex tw:shrink-0 tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-full tw:border tw:border-solid tw:px-3.5 tw:py-1.5 tw:transition-colors tw:duration-200 tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-[#0d4640] tw:disabled:cursor-not-allowed tw:disabled:opacity-40 ${
        copied
          ? 'tw:border-[#0d464033] tw:bg-[#e5f0ec] tw:text-[#0d4640]'
          : 'tw:border-[#0d464033] tw:bg-white tw:text-[#0d4640] tw:enabled:hover:border-[#0d4640] tw:enabled:hover:bg-[#0d4640] tw:enabled:hover:text-white'
      }`}
    >
      <FontAwesomeIcon icon={copied ? faCheck : faCopy} className="tw:text-[12px]" aria-hidden="true" />
      {copied ? t('copied') : t('copy')}
    </button>
  );
}

/** Read-only link with a copy button. `placeholder`: an example shown dimmed while `value` is empty (copy stays disabled). */
export function Output({ label, value, placeholder, content }: { label: string; value: string; placeholder?: string; content: CopyContent }) {
  return (
    <div className="tw:flex tw:flex-col tw:gap-1.5">
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
        <span className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{label}</span>
        <CopyButton text={value} content={content} />
      </div>
      <div
        className="tw:rounded-xl tw:border tw:border-dashed tw:border-[#0d464040] tw:bg-white tw:px-3.5 tw:py-3 tw:text-[14px] tw:break-all tw:text-[#0d4640]"
        style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}
      >
        {value || (placeholder ? <span className="tw:text-[#0d464080] tw:select-none">{placeholder}</span> : '—')}
      </div>
    </div>
  );
}
