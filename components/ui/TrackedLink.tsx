'use client';

import type { AnchorHTMLAttributes } from 'react';
import { track } from '@/lib/analytics';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string;
  params?: Record<string, string>;
};

/** <a> that sends a GA event when clicked. */
export default function TrackedLink({ event, params, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, params);
        onClick?.(e);
      }}
    />
  );
}
