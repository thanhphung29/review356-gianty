'use client';

import { useDeferredValue, useState, type CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Field, Output, TextInput } from './ui';

export function embedSrc(query: string, zoom: number) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query.trim())}&z=${zoom}&output=embed`;
}

export default function MapEmbedGenerator() {
  const t = useTranslations('tools.embed');
  const [query, setQuery] = useState('');
  const [width, setWidth] = useState('100%');
  const [height, setHeight] = useState('400');
  const [zoom, setZoom] = useState(16);
  const previewQuery = useDeferredValue(query.trim());

  // Same template for the real code and the dimmed placeholder (query slot shown as a readable token), so the
  // code block looks and measures the same before and after a business is entered.
  const iframeCode = (src: string) =>
    `<iframe src="${src}" width="${width.trim() || '100%'}" height="${height.trim() || '400'}" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const code = query.trim() ? iframeCode(embedSrc(query, zoom)) : '';
  const placeholder = iframeCode(`https://www.google.com/maps?q=${t('placeholderQuery')}&z=${zoom}&output=embed`);

  return (
    <div className="tw:flex tw:flex-col tw:gap-6">
      <div className="tw:grid tw:grid-cols-1 tw:gap-4 tw:sm:grid-cols-3 tw:lg:grid-cols-[2fr_1fr_1fr_1fr] tw:*:min-w-0">
        <div className="tw:sm:col-span-3 tw:lg:col-span-1">
          <Field label={t('query')} hint={t('queryHint')}>
            <TextInput value={query} onChange={(e) => setQuery(e.target.value)} />
          </Field>
        </div>
        <Field label={t('width')}>
          <TextInput value={width} onChange={(e) => setWidth(e.target.value)} />
        </Field>
        <Field label={t('height')}>
          <TextInput inputMode="numeric" value={height} onChange={(e) => setHeight(e.target.value)} />
        </Field>
        <Field label={`${t('zoom')}: ${zoom}`}>
          <input
            type="range"
            min={10}
            max={20}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            // white track + gold fill up to the thumb (.range-gold in globals.css)
            style={{ '--fill': `${((zoom - 10) / 10) * 100}%` } as CSSProperties}
            className="range-gold tw:mx-0 tw:mt-2.5 tw:mb-0 tw:w-full tw:min-w-0"
          />
        </Field>
      </div>
      <Output label={t('result')} value={code} code placeholder={placeholder} />
      {previewQuery && (
        <div className="tw:flex tw:flex-col tw:gap-1.5">
          <span className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{t('preview')}</span>
          <iframe
            title={t('preview')}
            src={embedSrc(previewQuery, zoom)}
            className="tw:h-[360px] tw:w-full tw:rounded-xl tw:border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
