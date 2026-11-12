'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Field, Output, TextInput } from './ui';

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
    <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:*:min-w-0">
      <div className="tw:flex tw:flex-col tw:gap-4">
        <Field label={t('website')}>
          <TextInput type="url" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </Field>
        <Field label={t('campaign')}>
          <TextInput value={campaign} onChange={(e) => setCampaign(e.target.value)} />
        </Field>
        {showError && <span className="tw:text-[13px] tw:text-[#ba493b]">{t('invalidUrl')}</span>}
        <Output label={t('result')} value={tracked ?? ''} />
      </div>
      <div className="tw:flex tw:flex-col tw:gap-4">
        <Field label={t('placeId')} hint={t('placeIdHint')}>
          <TextInput value={placeId} onChange={(e) => setPlaceId(e.target.value)} />
        </Field>
        <Output label={t('reviewResult')} value={reviewLink} />
      </div>
    </div>
  );
}
