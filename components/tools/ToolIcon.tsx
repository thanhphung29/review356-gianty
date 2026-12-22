import type { ReactNode } from 'react';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { TOOLS } from '@/lib/tools';

type Tool = (typeof TOOLS)[number];

/** Pin colours, same as the home page step markers: teal for guides, coral/orange for tools. */
export const KIND_COLOR = { guide: '#0d4640', tool: '#cf4934' } as const;

/** Pin sizes: md = tool cards, lg = large tile. */
const SIZES = {
  md: 'tw:m-[7px] tw:h-11 tw:w-11 tw:text-[17px] tw:shadow-[0_0_0_6px_#f7f4ed]',
  lg: 'tw:m-[7px] tw:h-14 tw:w-14 tw:text-[22px] tw:shadow-[0_0_0_7px_#fff,0_8px_20px_rgba(13,70,64,.16)]',
} as const;

/**
 * Font Awesome icon inside a map-pin marker — the same shape as the home page step markers
 * (.decision-marker / .journey-step-marker): a square with radius 50% 50% 50% 0 rotated -45deg so the
 * sharp corner points down, a light ring around it (in `className`), and the icon counter-rotated to stay upright.
 */
export function PinIcon({
  icon,
  children,
  color,
  iconColor = '#fff',
  className = SIZES.md,
}: {
  /** the icon, or `children` (e.g. a number) when there is none */
  icon?: IconDefinition;
  children?: ReactNode;
  color: string;
  iconColor?: string;
  className?: string;
}) {
  return (
    <span
      className={`tw:inline-flex tw:shrink-0 tw:rotate-[-45deg] tw:items-center tw:justify-center tw:rounded-[50%_50%_50%_0] ${className}`}
      style={{ background: color }}
      aria-hidden="true"
    >
      {icon ? <FontAwesomeIcon icon={icon} className="tw:rotate-45" style={{ color: iconColor }} /> : children}
    </span>
  );
}

/** A tool's icon in its pin (teal for guides, coral for tools). */
export default function ToolIcon({ tool, size = 'md' }: { tool: Tool; size?: keyof typeof SIZES }) {
  return <PinIcon icon={tool.icon} color={KIND_COLOR[tool.kind]} className={SIZES[size]} />;
}
