'use client';

import { useDeferredValue, useState, type CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Field, TextInput } from './ui';

export function embedSrc(query: string, zoom: number) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query.trim())}&z=${zoom}&output=embed`;
}

/** Map embed state: the iframe code, a dimmed placeholder of the same shape, and the (deferred) preview query. */
export function useMapEmbed() {
  const t = useTranslations('tools.embed');
  const [query, setQuery] = useState('');
  const [width, setWidth] = useState('100%');
  const [height, setHeight] = useState('400');
  const [zoom, setZoom] = useState(16);
  const previewQuery = useDeferredValue(query.trim());
  const w = width.trim() || '100%';
  const h = height.trim() || '400';

  // Same template for the real code and the dimmed placeholder (query slot shown as a readable token), so the
  // code block looks and measures the same before and after a business is entered.
  const iframeCode = (src: string) =>
    `<iframe src="${src}" width="${w}" height="${h}" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  const code = query.trim() ? iframeCode(embedSrc(query, zoom)) : '';
  const placeholder = iframeCode(`https://www.google.com/maps?q=${t('placeholderQuery')}&z=${zoom}&output=embed`);

  return {
    query,
    setQuery,
    width,
    setWidth,
    height,
    setHeight,
    zoom,
    setZoom,
    w,
    h,
    previewQuery,
    code,
    placeholder,
    // differs from the pre-filled values (GA `form_changed`)
    queryChanged: query !== '',
    sizeChanged: width !== '100%' || height !== '400' || zoom !== 16,
  };
}
export type MapEmbedState = ReturnType<typeof useMapEmbed>;

export function MapQueryField({ state }: { state: MapEmbedState }) {
  const t = useTranslations('tools.embed');
  return (
    <Field label={t('query')} hint={t('queryHint')}>
      <TextInput value={state.query} onChange={(e) => state.setQuery(e.target.value)} />
    </Field>
  );
}

export function MapSizeFields({ state }: { state: MapEmbedState }) {
  const t = useTranslations('tools.embed');
  const { width, setWidth, height, setHeight, zoom, setZoom } = state;
  return (
    <div className="tw:grid tw:grid-cols-2 tw:gap-3.5 tw:*:min-w-0">
      <Field label={t('width')}>
        <TextInput value={width} onChange={(e) => setWidth(e.target.value)} />
      </Field>
      <Field label={t('height')}>
        <TextInput inputMode="numeric" value={height} onChange={(e) => setHeight(e.target.value)} />
      </Field>
      <div className="tw:col-span-2">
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
    </div>
  );
}
