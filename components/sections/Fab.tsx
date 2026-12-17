'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import Script from 'next/script';
import { useTranslations } from 'next-intl';
import { useChatWidgets } from '@/components/fab/useChatWidgets';
import { track } from '@/lib/analytics';
import HomeLink from '@/components/ui/HomeLink';
import { useHydrated } from '@/lib/use-client';
import { restoreHtmlClasses, setHtmlClass } from '@/lib/html-classes';

const ZALO_OA_ID = '3120150977239370107';
const KORIVA = {
  src: 'https://koriva.sgcharo.com/widget.js',
  'data-key': 'pk_lw0rvfLaRrYe3CY_MZIuU6lcGq-YR4Ur',
  'data-api': 'https://koriva.sgcharo.com',
  'data-offset-x': '14',
  'data-offset-y': '35',
} as const;

declare global {
  interface Window {
    korivaSettings?: { locale: string };
    Koriva?: { setLocale: (locale: string) => void; ask?: (text: string, options?: { send?: boolean }) => void };
  }
}

/**
 * Floating support cluster (bottom-right): Zalo bubble + Koriva AI chat + "free diagnosis" button.
 * The cluster is always expanded; the chat widgets are loaded after hydration.
 */
export default function Fab() {
  const t = useTranslations('fab');
  const fabRef = useRef<HTMLDivElement>(null);
  const ready = useHydrated();

  // Cluster is always expanded: flag it on <html> for the widget-positioning CSS. Layout effect + restore:
  // after a language switch <html> comes back without our classes, put them back before the next paint.
  useLayoutEffect(() => {
    restoreHtmlClasses();
    setHtmlClass('r365-hover-open', true);
    setHtmlClass('r365-fab-open', true);
    return () => {
      setHtmlClass('r365-hover-open', false);
      setHtmlClass('r365-fab-open', false);
    };
  }, []);

  const hasZaloSdk = useChatWidgets(fabRef, ready);
  const korivaLocale = t('korivaLocale');

  const zaloWelcome = t('zaloWelcome');

  // Zalo bubble container: created once per page load and never removed, so the SDK's bubble/chat
  // survives language switches (the welcome message stays in the language of the first load).
  useEffect(() => {
    if (!ready || document.querySelector('.zalo-chat-widget')) return;
    const w = document.createElement('div');
    w.className = 'zalo-chat-widget';
    w.dataset.oaid = ZALO_OA_ID;
    w.dataset.welcomeMessage = zaloWelcome;
    w.dataset.autopopup = '0';
    w.dataset.width = '';
    w.dataset.height = '';
    document.body.appendChild(w);
  }, [ready, zaloWelcome]);

  /*
   * Koriva follows the language without a reload: its launcher normally survives the switch, so just
   * call Koriva.setLocale(). If the launcher is gone, run widget.js again (it reads
   * window.korivaSettings.locale at boot). On the first page load window.Koriva doesn't exist yet
   * and <Script> below loads the widget.
   */
  useEffect(() => {
    if (!ready) return;
    window.korivaSettings = { locale: korivaLocale };
    if (!window.Koriva) return;
    if (document.querySelector('[data-koriva-widget]')) {
      window.Koriva.setLocale(korivaLocale);
      return;
    }
    const script = document.createElement('script');
    script.src = KORIVA.src;
    script.async = true;
    for (const [k, v] of Object.entries(KORIVA)) if (k.startsWith('data-')) script.setAttribute(k, v);
    document.body.appendChild(script);
  }, [ready, korivaLocale]);
  const open = ready;

  return (
    <>
      <div
        ref={fabRef}
        className={['r365-fab', open && 'is-open hover-open cta-revealed', hasZaloSdk && 'has-zalo-sdk'].filter(Boolean).join(' ')}
        data-fab=""
      >
        <div className="r365-support">
          <a
            className="r365-item r365-zalo"
            href={`https://zalo.me/${ZALO_OA_ID}`}
            target="_blank"
            rel="noopener"
            aria-label={t('zaloAria')}
            data-fab-zalo=""
            tabIndex={open ? 0 : -1}
            onClick={() => track('zalo_click', { zalo_location: 'other' })}
          >
            Zalo
          </a>{' '}
          <button className="r365-toggle" type="button" aria-label={t('supportAria')} aria-expanded={open} data-fab-toggle="">
            <svg className="ring" viewBox="0 0 100 100" width="80" height="80" aria-hidden="true">
              <defs>
                <path id="r365SupportRing" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
              </defs>
              <text fill="#1C1917" fontSize="11" fontWeight="700" style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif' }}>
                <textPath href="#r365SupportRing" letterSpacing="1">
                  {t('supportLabel')}
                </textPath>
              </text>
            </svg>{' '}
            <span className="r365-knob">
              <img className="ic-head" src="/group-chat-icon.svg" alt="" width="48" height="48" />{' '}
              <svg className="ic-close" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </span>
          </button>
        </div>{' '}
        <HomeLink className="r365-diag" hash="contact" data-trial-btn="" aria-label={t('diagnosisAria')} onClick={() => track('cta_click', { cta_location: 'floating' })}>
          <span className="pulse" />
          <span className="pulse d2" />{' '}
          <svg className="ring" viewBox="0 0 100 100" width="60" height="60" aria-hidden="true">
            <defs>
              <path id="r365Ring" d="M50 50 m-36 0 a36 36 0 1 1 72 0" />
            </defs>
            <text fill="#FFFFFF" fontSize="14.5" fontWeight="700" letterSpacing="0.3" style={{ fontFamily: 'var(--font-be-vietnam-pro), sans-serif' }}>
              <textPath href="#r365Ring" startOffset="50%" textAnchor="middle">
                {t('diagnosisArcTop')}
              </textPath>
            </text>
          </svg>{' '}
          <span className="inner">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3v5a4 4 0 0 0 8 0V3" />
              <path d="M10 12v3a4.5 4.5 0 0 0 9 0v-2" />
              <circle cx="19" cy="10.5" r="2.2" />
            </svg>{' '}
            <span className="free">{t('diagnosisArcBottom')}</span>
          </span>
        </HomeLink>
      </div>

      {ready && (
        <>
          {/* widget.js reads window.korivaSettings when it loads; this inline script runs first. */}
          <Script id="koriva-settings" strategy="afterInteractive">{`window.korivaSettings = ${JSON.stringify({ locale: korivaLocale })};`}</Script>
          <Script id="zalo-sdk-js" src="https://sp.zalo.me/plugins/sdk.js" strategy="afterInteractive" />
          <Script
            id="koriva-widget-js"
            strategy="afterInteractive"
            {...KORIVA}
          />
        </>
      )}
    </>
  );
}
