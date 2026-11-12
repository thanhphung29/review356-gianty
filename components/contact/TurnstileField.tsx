'use client';

import { useEffect, useRef, type CSSProperties, type Ref } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { env } from '@/lib/env';

/** How long to wait for a refreshed token at submit time before asking the user to verify again. */
const REFRESH_TIMEOUT_MS = 10_000;

/**
 * Token to send with a form. Turnstile tokens expire after 300s and are single-use:
 * - valid token: return it;
 * - expired token: reset the widget and wait for a fresh one (managed challenges usually re-pass silently);
 * - no token yet (challenge not completed): return '' so the form asks the user to verify.
 */
export async function getFreshToken(widget: TurnstileInstance | undefined): Promise<string> {
  if (!widget) return '';
  if (!widget.isExpired()) return widget.getResponse() ?? '';
  widget.reset();
  try {
    return await widget.getResponsePromise(REFRESH_TIMEOUT_MS);
  } catch {
    return '';
  }
}

const BOX_STYLE: CSSProperties = { display: 'flex', justifyContent: 'center', minHeight: '65px', margin: '2px 0' };

type Props = {
  /** DOM id of the widget container (also used to scale the widget). */
  id: string;
  /** Render the widget (only for the visible form). Otherwise an empty box of the same size is kept. */
  active: boolean;
  /** Marker attribute the site CSS targets: data-turnstile / data-turnstile-b. */
  marker: 'data-turnstile' | 'data-turnstile-b';
  instanceRef: Ref<TurnstileInstance | undefined>;
  onVerified?: () => void;
};

/**
 * Cloudflare Turnstile via @marsidev/react-turnstile (it injects api.js?render=explicit itself).
 * The iframe sits in a closed shadow root and is 300px wide, so on narrow screens the widget is
 * scaled down to the box width, as on the legacy page.
 */
export default function TurnstileField({ id, active, marker, instanceRef, onVerified }: Props) {
  const unfit = useRef<() => void>(undefined);
  useEffect(() => () => unfit.current?.(), []);

  const fitToBox = () => {
    unfit.current?.();
    const box = document.getElementById(id);
    if (!box) return;
    const apply = () => {
      const inner = box.firstElementChild as HTMLElement | null;
      if (!inner) return;
      const w = box.clientWidth;
      inner.style.transform = w > 0 && w < 300 ? `scale(${(w / 300).toFixed(3)})` : '';
      inner.style.transformOrigin = 'center center';
    };
    apply();
    window.addEventListener('resize', apply);
    unfit.current = () => window.removeEventListener('resize', apply);
  };

  const markerProps = { [marker]: '' };
  if (!active) return <div {...markerProps} style={BOX_STYLE} />;
  return (
    <Turnstile
      id={id}
      ref={instanceRef}
      siteKey={env.turnstileSiteKey}
      // Auto-refresh expired tokens / timed-out challenges and auto-retry failures (Cloudflare defaults, made explicit).
      options={{ refreshExpired: 'auto', refreshTimeout: 'auto', retry: 'auto' }}
      onSuccess={() => onVerified?.()}
      onWidgetLoad={fitToBox}
      style={BOX_STYLE}
      {...markerProps}
    />
  );
}
