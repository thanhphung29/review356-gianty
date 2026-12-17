import { Fragment } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

/** A Font Awesome star (gold) that reads as "★" for screen readers. */
export function Star({ className = '' }: { className?: string }) {
  return (
    <>
      <FontAwesomeIcon icon={faStar} className={`tw:mx-[.08em] tw:text-[.82em] tw:text-[#e3a73c] ${className}`} aria-hidden="true" />
      <span className="tw:sr-only">★</span>
    </>
  );
}

/**
 * Renders text with every "★" replaced by the Font Awesome star. Messages keep the plain "★" character,
 * so the same strings still work as plain text (page metadata, translations).
 */
export default function StarText({ text, starClassName }: { text: string; starClassName?: string }) {
  if (!text.includes('★')) return text;
  return text.split('★').map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <Star className={starClassName} />}
      {part}
    </Fragment>
  ));
}
