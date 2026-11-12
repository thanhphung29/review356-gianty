'use client';

import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';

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

/** Copy-to-clipboard button with a short "copied" confirmation. */
export function CopyButton({ text }: { text: string }) {
  const t = useTranslations('tools');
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
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1800);
      }}
      className="tw:shrink-0 tw:cursor-pointer tw:rounded-lg tw:border-0 tw:bg-[#0d4640] tw:px-3.5 tw:py-2 tw:text-[13px] tw:font-bold tw:text-white tw:transition tw:hover:bg-[#145b53] tw:disabled:cursor-not-allowed tw:disabled:opacity-40"
    >
      {copied ? t('copied') : t('copy')}
    </button>
  );
}

/** Read-only output (link or code) with a copy button. */
export function Output({ label, value, code = false }: { label: string; value: string; code?: boolean }) {
  return (
    <div className="tw:flex tw:flex-col tw:gap-1.5">
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
        <span className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{label}</span>
        <CopyButton text={value} />
      </div>
      {code ? (
        <pre className="tw:m-0 tw:max-h-[360px] tw:overflow-auto tw:rounded-xl tw:bg-[#0f2a27] tw:p-4 tw:text-[12.5px] tw:leading-relaxed tw:text-[#e5f0ec]">
          <code style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}>{value}</code>
        </pre>
      ) : (
        <div className="tw:break-all tw:rounded-xl tw:border tw:border-dashed tw:border-[#0d464040] tw:bg-[#f7f4ed] tw:px-3.5 tw:py-3 tw:text-[14px] tw:text-[#0d4640]" style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}>
          {value || '—'}
        </div>
      )}
    </div>
  );
}
