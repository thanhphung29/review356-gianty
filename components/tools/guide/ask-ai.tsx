'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { track } from '@/lib/analytics';

type Koriva = { open?: () => void };
type AskResult = 'copied' | 'opened' | 'unavailable';
const EVENT = 'r365:ask-ai';

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * "Ask AI" = the site's Koriva chat (bottom-right, loaded by <Fab>). Koriva's public API can only open the
 * panel (no way to pre-fill a message), so the question is copied to the clipboard and the user pastes it.
 * The outcome is broadcast to <AskAiToast>.
 */
export async function askAi(question: string, location: string) {
  const q = question.trim();
  const copied = q ? await copy(q) : false;
  const koriva = (window as unknown as { Koriva?: Koriva }).Koriva;
  let result: AskResult = 'unavailable';
  if (koriva?.open) {
    koriva.open();
    result = copied ? 'copied' : 'opened';
  }
  track('ask_ai_click', { ask_location: location });
  window.dispatchEvent(new CustomEvent<AskResult>(EVENT, { detail: result }));
}

/** Legacy `button{font:inherit}` is unlayered and beats Tailwind font utilities → set the font inline. */
export const BUTTON_FONT: CSSProperties = { fontFamily: 'var(--font-be-vietnam-pro), sans-serif', fontSize: 15, fontWeight: 600, lineHeight: 1.4 };

/** Speech-bubble outline icon (from the design). */
export function ChatIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="tw:shrink-0"
    >
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
  );
}

/** Button/link-looking trigger that asks the AI a fixed question. */
export function AskAiButton({
  question,
  location,
  className,
  style,
  children,
}: {
  question: string;
  location: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={() => askAi(question, location)} className={`tw:cursor-pointer ${className ?? ''}`} style={{ ...BUTTON_FONT, ...style }}>
      {children}
    </button>
  );
}

/** Small status message after an "ask AI" click (polite live region, auto-hides). */
export function AskAiToast() {
  const t = useTranslations('tools.guide.ai');
  const [msg, setMsg] = useState<{ key: AskResult; id: number } | null>(null);

  useEffect(() => {
    const on = (e: Event) => setMsg({ key: (e as CustomEvent<AskResult>).detail, id: Date.now() });
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  useEffect(() => {
    if (!msg) return;
    const id = setTimeout(() => setMsg(null), 5000);
    return () => clearTimeout(id);
  }, [msg]);

  return (
    <div role="status" aria-live="polite" className="tw:pointer-events-none tw:fixed tw:inset-x-0 tw:bottom-6 tw:z-[60] tw:flex tw:justify-center tw:px-4">
      {msg && (
        <div
          key={msg.id}
          className={`tw:flex tw:max-w-[520px] tw:items-start tw:gap-2.5 tw:rounded-2xl tw:px-4 tw:py-3 tw:text-[14px] tw:leading-snug tw:shadow-[0_12px_32px_rgba(16,24,40,.18)] tw:transition-[opacity,translate] tw:starting:translate-y-2 tw:starting:opacity-0 ${
            msg.key === 'unavailable' ? 'tw:bg-[#fef3f2] tw:text-[#b42318]' : 'tw:bg-[#0d4640] tw:text-white'
          }`}
        >
          <FontAwesomeIcon icon={faCircleInfo} className="tw:mt-0.5 tw:shrink-0" aria-hidden="true" />
          {t(msg.key)}
        </div>
      )}
    </div>
  );
}
