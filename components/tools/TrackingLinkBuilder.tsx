'use client';

import { useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Field, Output, TextInput, inputClass } from './ui';
import PlaceIdPicker from './PlaceIdPicker';

function withUtm(website: string, campaign: string) {
  try {
    const url = new URL(website.trim());
    if (!/^https?:$/.test(url.protocol)) return null;
    url.searchParams.set('utm_source', 'google');
    url.searchParams.set('utm_medium', 'organic');
    url.searchParams.set('utm_campaign', campaign.trim() || 'gbp');
    return url.toString();
  } catch {
    return null;
  }
}

export default function TrackingLinkBuilder() {
  const t = useTranslations('tools.tracking');
  const [website, setWebsite] = useState('https://');
  const [campaign, setCampaign] = useState('gbp');
  const [placeId, setPlaceId] = useState('');

  const tracked = withUtm(website, campaign);
  const showError = website.length > 8 && !tracked;
  const reviewLink = placeId.trim() ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId.trim())}` : '';

  return (
    <div className="tw:grid tw:gap-6 tw:lg:grid-cols-2 tw:*:min-w-0">
      {/* 1. Tracking link for the profile's Website button: teal card */}
      <LinkCard tone="teal" title={t('websiteCard.title')} desc={t('websiteCard.desc')}>
        <Field label={t('website')}>
          <TextInput type="url" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </Field>
        <Field label={t('campaign')}>
          <TextInput value={campaign} onChange={(e) => setCampaign(e.target.value)} />
        </Field>
        {showError && <span className="tw:text-[13px] tw:text-[#ba493b]">{t('invalidUrl')}</span>}
        <Output label={t('result')} value={tracked ?? ''} />
      </LinkCard>

      {/* 2. Review invitation link: gold card (#c68b22) */}
      <LinkCard tone="gold" title={t('reviewCard.title')} desc={t('reviewCard.desc')}>
        {/* Not <Field> (a <label>): the picker's modal must not sit inside a label, or clicks in it would focus this input. */}
        <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1.5">
          <label htmlFor="place-id" className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">
            {t('placeId')}
          </label>
          <div className="tw:relative">
            <input id="place-id" value={placeId} onChange={(e) => setPlaceId(e.target.value)} spellCheck={false} className={`${inputClass} tw:pr-12`} />
            <PlaceIdPicker onPick={setPlaceId} />
          </div>
          <span className="tw:text-xs tw:text-[#8a9691]">{t('placeIdHint')}</span>
        </div>
        <Output label={t('reviewResult')} value={reviewLink} />
      </LinkCard>
    </div>
  );
}

const TONES = {
  teal: {
    card: 'tw:border-[#0d464026] tw:bg-[linear-gradient(180deg,#eef6f2_0%,#f7fbf9_140px,#ffffff_100%)]',
    bar: 'tw:bg-[#0d4640]',
  },
  gold: {
    card: 'tw:border-[#c68b2259] tw:bg-[linear-gradient(180deg,#f9efdc_0%,#fcf7ee_140px,#ffffff_100%)]',
    bar: 'tw:bg-[#c68b22]',
  },
} as const;

/** One self-contained form: coloured top bar, title + one-line purpose, then its fields and output. */
function LinkCard({
  tone,
  title,
  desc,
  children,
}: {
  tone: keyof typeof TONES;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  const c = TONES[tone];
  return (
    <section className={`tw:relative tw:overflow-hidden tw:rounded-2xl tw:border tw:border-solid tw:p-5 tw:pt-6 tw:sm:p-6 tw:sm:pt-7 ${c.card}`}>
      <span aria-hidden="true" className={`tw:absolute tw:inset-x-0 tw:top-0 tw:h-1 ${c.bar}`} />
      <header className="tw:mb-5 tw:border-b tw:border-dashed tw:border-[#0d46401f] tw:pb-5" style={{ borderWidth: '0 0 1px' }}>
        <h3 className="tw:mt-0 tw:mb-1 tw:text-[17px] tw:font-extrabold tw:leading-snug tw:text-[#17231f]">{title}</h3>
        <p className="tw:m-0 tw:text-[13.5px] tw:leading-relaxed tw:text-[#52615c]">{desc}</p>
      </header>
      <div className="tw:flex tw:flex-col tw:gap-4">{children}</div>
    </section>
  );
}
