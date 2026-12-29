'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { askAi, ChatIcon } from './ask-ai';
import { useAskParams } from './step-tracking';

const KORIVA_ORIGIN = 'https://koriva.sgcharo.com';
const COUNT_KEY = 'r365-ai-messages';
/** Give up on "is replying" if the chat never reports the end of a reply (e.g. it failed to load). */
const ANSWER_TIMEOUT = 30_000;

/** Panel open/closed: <Fab>'s widget glue puts `r365-koriva-open` on <html>. */
function subscribeOpen(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
}
const isOpen = () => document.documentElement.classList.contains('r365-koriva-open');

/**
 * Replying, message count and unread replies, from the messages the Koriva chat frame posts to this window
 * (widget protocol: `{v: 1, source: 'koriva', payload: {type, …}}`):
 * - `busy {on}` while it writes a reply; each finished reply adds 2 messages (question + answer). The count is kept
 *   for the tab's session so the other tool pages show it too; it stays 0 if the chat never reports replies.
 * - `unread {count}`: replies not seen yet (the chat was closed while it answered); 0 once read.
 */
const chat = { busy: false, unread: 0 };
const listeners = new Set<() => void>();
function subscribeChat(onChange: () => void) {
  if (!listeners.size) window.addEventListener('message', onChatMessage);
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
    if (!listeners.size) window.removeEventListener('message', onChatMessage);
  };
}
/** The chat iframe inside the widget's shadow root (the panel may be served from another Koriva origin). */
const korivaFrame = () => document.querySelector('[data-koriva-widget]')?.shadowRoot?.querySelector('iframe')?.contentWindow ?? null;
function onChatMessage(e: MessageEvent) {
  if (e.origin !== KORIVA_ORIGIN && (!e.source || e.source !== korivaFrame())) return;
  const data = e.data;
  if (!data || data.source !== 'koriva' || typeof data.payload?.type !== 'string') return;
  const m = data.payload;
  if (m.type === 'busy') {
    const on = m.on === true;
    if (on === chat.busy) return;
    if (!on) sessionStorage.setItem(COUNT_KEY, String(getCount() + 2));
    chat.busy = on;
  } else if (m.type === 'unread') {
    const n = Math.max(0, Number(m.count) || 0);
    if (n === chat.unread) return;
    chat.unread = n;
  } else return;
  listeners.forEach((fn) => fn());
}
const getBusy = () => chat.busy;
const getUnread = () => chat.unread;
const getCount = () => Number(sessionStorage.getItem(COUNT_KEY)) || 0;
const serverFalse = () => false;
const serverZero = () => 0;

function useKorivaChat() {
  const open = useSyncExternalStore(subscribeOpen, isOpen, serverFalse);
  const busy = useSyncExternalStore(subscribeChat, getBusy, serverFalse);
  const count = useSyncExternalStore(subscribeChat, getCount, serverZero);
  const unread = useSyncExternalStore(subscribeChat, getUnread, serverZero);
  return { open, busy, count, unread };
}

function PulseDot() {
  return (
    <span className="tw:relative tw:flex tw:size-2.5 tw:flex-none" aria-hidden="true">
      <span className="tw:absolute tw:inset-0 tw:animate-ping tw:rounded-full tw:bg-[#e55942] tw:opacity-60 tw:motion-reduce:animate-none" />
      <span className="tw:relative tw:size-2.5 tw:rounded-full tw:bg-[#e55942]" />
    </span>
  );
}

/**
 * Hero question box. Asking sends the question to the Koriva chat (it opens with the question as the first
 * bubble) and empties the box. The box then follows the chat: while the panel is open it turns light teal with a
 * "Chatting" badge, the button becomes "Send to chat" and the line under the box says "replying…" / "conversation
 * open · N messages"; once closed: "N messages so far" + "View conversation".
 */
export default function AiAssistantCard({ ns, location }: { ns: string; location: string }) {
  const t = useTranslations('tools.guide.ai');
  const tp = useTranslations(`${ns}.ai`);
  const [q, setQ] = useState('');
  const [waiting, setWaiting] = useState(false); // sent from here, reply not finished yet
  const [asked, setAsked] = useState(false);
  const chips = tp.raw('chips') as string[];
  const { open, busy, count, unread } = useKorivaChat();
  const askParams = useAskParams();

  // "Replying" ends with the reply (busy → off), when the panel is closed, or after a timeout.
  useEffect(() => {
    if (!waiting) return;
    const id = setTimeout(() => setWaiting(false), ANSWER_TIMEOUT);
    return () => clearTimeout(id);
  }, [waiting]);
  // Adjust during render (not in an effect) when the chat closes or a reply finishes.
  const [prev, setPrev] = useState({ open, busy });
  if (open !== prev.open || busy !== prev.busy) {
    setPrev({ open, busy });
    if ((prev.open && !open) || (prev.busy && !busy)) setWaiting(false);
  }

  /** `chip`: number of the suggested question, when one was clicked. */
  const send = (text: string, where: string, chip?: number) => {
    if (!text.trim() || !askAi(text, where, { params: askParams({ chip }) })) return;
    setQ('');
    setAsked(true);
    setWaiting(true);
  };

  const answering = open && (busy || waiting);
  const hadChat = asked || count > 0 || unread > 0;

  return (
    <div
      className={`tw:box-border tw:flex tw:w-full tw:flex-col tw:gap-3 tw:rounded-[18px] tw:border tw:p-4 tw:text-left tw:shadow-[0_12px_32px_rgba(16,24,40,.08)] tw:transition-colors tw:duration-300 tw:sm:p-[18px] ${
        open ? 'tw:border-[#8fc7b5] tw:bg-[#f3f9f6]' : 'tw:border-[#d0d5dd] tw:bg-white'
      }`}
    >
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-2.5">
        <div className="tw:flex tw:items-center tw:gap-2.5 tw:text-[15px] tw:font-semibold tw:text-[#101828]">
          <span
            className={`tw:flex tw:size-8 tw:items-center tw:justify-center tw:rounded-[10px] tw:text-[#0d4640] tw:transition-colors ${open ? 'tw:bg-[#cfe3dc]' : 'tw:bg-[#e5f0ec]'}`}
          >
            <ChatIcon size={18} />
          </span>
          {t('title')}
        </div>
        {open && (
          <span className="tw:shrink-0 tw:rounded-full tw:bg-[#cfe3dc] tw:px-2.5 tw:py-1 tw:text-[12px] tw:font-bold tw:text-[#0d4640]">{t('chatting')}</span>
        )}
      </div>

      <form
        className="tw:flex tw:flex-col tw:gap-2.5 tw:sm:flex-row tw:sm:items-stretch"
        onSubmit={(e) => {
          e.preventDefault();
          send(q, location);
        }}
      >
        <label htmlFor="guide-ask" className="tw:sr-only">
          {t('label')}
        </label>
        <input
          id="guide-ask"
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={open ? t('placeholderOpen') : tp('placeholder')}
          className={`tw:box-border tw:min-h-12 tw:min-w-0 tw:flex-1 tw:rounded-xl tw:border ${open ? 'tw:border-[#b5d3c9]' : 'tw:border-[#d0d5dd]'} tw:bg-white tw:px-4 tw:py-3 tw:text-[#101828] tw:outline-none tw:placeholder:text-[#98a2b3] tw:focus:border-[#0d4640] tw:focus:ring-3 tw:focus:ring-[#0d46401f]`}
          style={{ font: '400 16px/1.4 var(--font-be-vietnam-pro), sans-serif' }}
        />
        {/* Same coral + teal-wave button as the header CTA. */}
        <button
          type="submit"
          className="button cta-wave tw:shrink-0 tw:cursor-pointer tw:whitespace-nowrap tw:border-0"
          // dimmed while the chat is open and the box is empty (nothing to send yet)
          style={{ marginLeft: 0, minHeight: 48, fontSize: 15, opacity: open && !q.trim() ? 0.55 : 1 }}
        >
          {open ? t('submitOpen') : t('submit')}
        </button>
      </form>

      {/* Chat state, under the question box (polite live region so screen readers hear "replying" / "open" / "N messages"). */}
      <div role="status" aria-live="polite" className="tw:empty:hidden">
        {open ? (
          answering ? (
            <div className="tw:flex tw:items-center tw:gap-2.5 tw:text-[14px] tw:leading-snug tw:font-semibold tw:text-[#0d4640]">
              <PulseDot />
              {t('answering')}
            </div>
          ) : (
            <div className="tw:flex tw:items-center tw:gap-2 tw:text-[14px] tw:leading-snug tw:text-[#475467]">
              <FontAwesomeIcon icon={faCheck} className="tw:shrink-0 tw:text-[14px] tw:text-[#0d4640]" aria-hidden="true" />
              <span>
                {t('chatOpen')}
                {count > 0 && <> · {t('messages', { n: count })}</>}
              </span>
            </div>
          )
        ) : hadChat ? (
          <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-x-2.5 tw:gap-y-1.5 tw:text-[14px] tw:leading-snug tw:text-[#475467]">
            {/* unread replies (the chat was closed while it answered) come first: that is the news */}
            {unread > 0 ? (
              <span className="tw:inline-flex tw:items-center tw:gap-2 tw:font-semibold tw:text-[#b42318]">
                <span aria-hidden="true" className="tw:size-2 tw:rounded-full tw:bg-[#e55942]" />
                {t('unread', { n: unread })}
              </span>
            ) : (
              count > 0 && <span className="tw:font-semibold tw:text-[#0d4640]">{t('hadMessages', { n: count })}</span>
            )}
            <button
              type="button"
              onClick={() => askAi('', `${location}_reopen`, { params: askParams() })}
              className="tw:inline-flex tw:min-h-9 tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-full tw:border tw:border-[#b5d3c9] tw:bg-white tw:px-3.5 tw:py-1.5 tw:text-[#0d4640] tw:transition-colors tw:hover:bg-[#f2f8f5]"
              style={{ font: '600 13px/1.4 var(--font-be-vietnam-pro), sans-serif' }}
            >
              {t('reopen')}
            </button>
          </div>
        ) : null}
      </div>

      <div className="tw:flex tw:flex-wrap tw:gap-2">
        {chips.map((c, i) => (
          <button
            key={c}
            type="button"
            onClick={() => send(c, `${location}_chip`, i + 1)}
            className="tw:min-h-10 tw:cursor-pointer tw:rounded-full tw:border tw:border-[#eaecf0] tw:bg-[#f2f4f7] tw:px-3.5 tw:py-2 tw:text-left tw:text-[#344054] tw:transition-colors tw:hover:border-[#b5d3c9] tw:hover:bg-[#e5f0ec] tw:hover:text-[#0d4640]"
            style={{ font: '400 14px/1.4 var(--font-be-vietnam-pro), sans-serif' }}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="tw:m-0 tw:text-[12px] tw:leading-normal tw:text-[#475467]">{t('disclaimer')}</p>
    </div>
  );
}
