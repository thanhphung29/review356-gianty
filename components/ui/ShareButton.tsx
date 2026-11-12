'use client';

import { useEffect, useRef, useState, type ButtonHTMLAttributes } from 'react';
import { track } from '@/lib/analytics';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Element id the shared link points to (page URL + "#target"). */
  target: string;
};

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through: no permission / not https */
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  Object.assign(ta.style, { position: 'fixed', top: '0', opacity: '0' });
  document.body.appendChild(ta);
  ta.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    ta.remove();
  }
}

/** Copies a deep link to a card; shows the "copied" state ([data-copied]) for 2.2s. */
export default function ShareButton({ target, ...rest }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    const url = `${location.href.split(/[?#]/)[0]}#${target}`;
    if (!(await copyText(url))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
    track('share_link_click', { share_location: target });
  };

  return <button type="button" className="card-share" data-share-target={target} data-copied={copied ? '' : undefined} onClick={onClick} {...rest} />;
}
