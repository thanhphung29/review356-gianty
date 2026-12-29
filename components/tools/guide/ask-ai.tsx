'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { track } from '@/lib/analytics';
import { useAskParams } from './step-tracking';

const UNAVAILABLE_EVENT = 'r365:ask-ai-unavailable';

/**
 * "Ask AI" = the site's Koriva chat (bottom-right, loaded by <Fab>): opens it and sends the question.
 * `send: false` only fills the chat input, for the visitor to finish; an empty question just opens the chat.
 * Returns false (and <AskAiToast> says so) if the widget hasn't loaded.
 */
export function askAi(question: string, location: string, { send = true, params }: { send?: boolean; params?: Record<string, string> } = {}): boolean {
  // never the question itself: visitors may type personal details
  track('ask_ai_click', { ask_location: location, ...params });
  if (window.Koriva?.ask) {
    window.Koriva.ask(question, { send });
    return true;
  }
  window.dispatchEvent(new Event(UNAVAILABLE_EVENT));
  return false;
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

/** Button/link-looking trigger that asks the AI a fixed question. One ending in a colon is left for the visitor to complete. */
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
  const askParams = useAskParams();
  return (
    <button
      type="button"
      onClick={() => askAi(question, location, { send: !/[:：]\s*$/.test(question), params: askParams() })}
      className={`tw:cursor-pointer ${className ?? ''}`}
      style={{ ...BUTTON_FONT, ...style }}
    >
      {children}
    </button>
  );
}

/** Small message when the chat isn't available (polite live region, auto-hides). */
export function AskAiToast() {
  const t = useTranslations('tools.guide.ai');
  const [msg, setMsg] = useState<{ id: number } | null>(null);

  useEffect(() => {
    const on = () => setMsg({ id: Date.now() });
    window.addEventListener(UNAVAILABLE_EVENT, on);
    return () => window.removeEventListener(UNAVAILABLE_EVENT, on);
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
          className="tw:flex tw:max-w-[520px] tw:items-start tw:gap-2.5 tw:rounded-2xl tw:px-4 tw:py-3 tw:text-[14px] tw:leading-snug tw:shadow-[0_12px_32px_rgba(16,24,40,.18)] tw:transition-[opacity,translate] tw:starting:translate-y-2 tw:starting:opacity-0 tw:bg-[#fef3f2] tw:text-[#b42318]"
        >
          <FontAwesomeIcon icon={faCircleInfo} className="tw:mt-0.5 tw:shrink-0" aria-hidden="true" />
          {t('unavailable')}
        </div>
      )}
    </div>
  );
}
