'use client';

import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & {
  /** Delay (ms) before revealing once the element enters the viewport. */
  delay?: number;
  /**
   * When the URL hash equals this element's id (e.g. /#partner-sales): reveal instantly,
   * scroll to it and play the `is-hl` highlight animation.
   */
  highlightOnHash?: boolean;
};

const HIDDEN: CSSProperties = { opacity: '0', transform: 'translateY(22px)' };
const SHOWN: CSSProperties = { opacity: '1', transform: 'translateY(0)' };
const TRANSITION = 'opacity .6s ease, transform .6s ease';

/** Fade/slide-in on scroll (replaces the legacy [data-reveal] IntersectionObserver). */
export default function Reveal({ delay = 0, highlightOnHash = false, style, className, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        timer = setTimeout(() => setShown(true), delay);
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  useEffect(() => {
    if (!highlightOnHash) return;
    const el = ref.current;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let frame = 0;
    const onHash = () => {
      if (!el || !el.id || location.hash.slice(1) !== el.id) return;
      timer = setTimeout(() => {
        // Reveal without transition so the 22px offset doesn't skew the scroll position.
        setInstant(true);
        setShown(true);
        setHighlight(false);
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          frame = requestAnimationFrame(() => {
            setInstant(false);
            setHighlight(true); // re-adding the class restarts the highlight animation
          });
        });
      }, 150);
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [highlightOnHash]);

  return (
    <div
      ref={ref}
      className={highlight ? `${className ?? ''} is-hl`.trim() : className}
      style={{ ...style, ...(shown ? SHOWN : HIDDEN), transition: instant ? 'none' : TRANSITION }}
      {...rest}
    />
  );
}
