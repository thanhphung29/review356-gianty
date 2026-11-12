'use client';

import type { AnchorHTMLAttributes } from 'react';
import { Link, usePathname } from '@/i18n/navigation';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { hash: string };

/**
 * Link to a section of the home page (#contact, #solutions…). On the home page it is a plain
 * in-page anchor (legacy behaviour); on sub-pages (/tools…) it navigates to "/#hash" in the current locale.
 */
export default function HomeLink({ hash, ...rest }: Props) {
  const pathname = usePathname();
  if (pathname === '/') return <a href={`#${hash}`} {...rest} />;
  return <Link href={{ pathname: '/', hash }} {...rest} />;
}
