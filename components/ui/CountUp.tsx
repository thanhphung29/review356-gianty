'use client';

import { useEffect, useRef, useState, type HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & { value: string };

function parse(raw: string) {
  const target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
  const sep = raw.includes('.') ? '.' : raw.includes(',') ? ',' : '';
  const suffix = raw.replace(/[0-9.,\s]/g, '');
  const fmt = (n: number) => (sep ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n)) + suffix;
  return { target, fmt };
}

/** Counts up from value-1000 to value (ease-out, 1.4s) when 40% visible. Keeps "10.000+" / "10,000+" formatting. */
export default function CountUp({ value, ...rest }: Props) {
  const { target, fmt } = parse(value);
  const animated = Number.isFinite(target) && target >= 2000;
  const start = target - 1000;
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(start);

  useEffect(() => {
    const el = ref.current;
    if (!animated || !el) return;
    let raf = 0;
    const run = () => {
      let t0: number | null = null;
      const step = (ts: number) => {
        t0 ??= ts;
        const p = Math.min(1, (ts - t0) / 1400);
        setN(Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [animated, start, target]);

  return (
    <div ref={ref} {...rest}>
      {animated ? fmt(n) : value}
    </div>
  );
}
