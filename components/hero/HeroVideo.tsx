'use client';

import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { useClientValue } from '@/lib/use-client';

const READY_EVENTS = ['canplay', 'playing', 'loadeddata', 'error'] as const;
const isInAppBrowser = () => /Zalo|MicroMessenger/i.test(navigator.userAgent || '');

/**
 * Demo video inside the PC mock-up.
 * - Normal browsers: muted autoplay loop; the spinner hides once the video can play.
 * - Zalo / WeChat in-app browsers block autoplay: show a poster + play button instead.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inApp = useClientValue(isInAppBrowser, false);
  const [posterDismissed, setPosterDismissed] = useState(false);

  // The video may already be playable before hydration, so read readyState instead of only listening.
  const subscribe = useCallback((onChange: () => void) => {
    const v = videoRef.current;
    if (!v) return () => {};
    READY_EVENTS.forEach((e) => v.addEventListener(e, onChange));
    return () => READY_EVENTS.forEach((e) => v.removeEventListener(e, onChange));
  }, []);
  const playable = useSyncExternalStore(
    subscribe,
    () => {
      const v = videoRef.current;
      return !!v && (v.readyState >= 3 || !!v.error);
    },
    () => false,
  );

  // iOS needs the attributes, not only the properties, to autoplay inline.
  const setVideo = useCallback((v: HTMLVideoElement | null) => {
    videoRef.current = v;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('webkit-playsinline', 'true');
    if (!isInAppBrowser()) v.play()?.catch(() => {});
  }, []);

  const playFromPoster = () => {
    setPosterDismissed(true);
    const v = videoRef.current;
    if (!v) return;
    v.preload = 'auto';
    v.play()?.catch(() => {});
  };

  return (
    <div style={{ position: 'absolute', left: '4.74%', top: '2.5%', width: '90.31%', height: '67.08%', overflow: 'hidden', background: '#000' }}>
      <video
        ref={setVideo}
        src="/video-demo.mp4"
        muted
        loop
        playsInline
        webkit-playsinline=""
        autoPlay={!inApp}
        preload={inApp ? 'none' : 'auto'}
        style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
      />
      <div className={playable || inApp ? 'pc-video-loader is-hidden' : 'pc-video-loader'} />
      {inApp && !posterDismissed && (
        <button type="button" className="pc-video-poster" aria-label="Phat video demo Review365" onClick={playFromPoster}>
          {/* eslint-disable-next-line @next/next/no-img-element -- same poster markup as the legacy page */}
          <img src="/thumb-video.png" alt="Xem video demo Review365" />
          <span className="pc-video-play">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
