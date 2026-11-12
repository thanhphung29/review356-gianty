import type { CSSProperties } from 'react';

/** Convert an inline CSS string ("a-b: c; d: e") to a React style object. */
export function cssStyle(str: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of str.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    if (k.startsWith('--')) out[k] = v;
    else {
      let key = k.replace(/^-ms-/, 'ms-').replace(/^-/, '').replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
      if (/^(webkit|moz)/i.test(key)) key = key[0].toUpperCase() + key.slice(1);
      out[key] = v;
    }
  }
  return out as CSSProperties;
}
