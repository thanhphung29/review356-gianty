'use client';

import { useState } from 'react';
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

/** Tracking link state: the website link with UTM and the write-a-review link (both empty until valid input). */
export function useTrackingLink() {
  const [website, setWebsite] = useState('https://');
  const [campaign, setCampaign] = useState('gbp');
  const [placeId, setPlaceId] = useState('');
  const tracked = withUtm(website, campaign) ?? '';
  const id = placeId.trim();

  return {
    website,
    setWebsite,
    campaign,
    setCampaign,
    placeId,
    setPlaceId,
    tracked,
    invalid: website.length > 8 && !tracked,
    // differs from the pre-filled values (GA `form_changed`)
    websiteChanged: website !== 'https://' || campaign !== 'gbp',
    reviewChanged: placeId !== '',
    reviewLink: id ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}` : '',
  };
}
export type TrackingLinkState = ReturnType<typeof useTrackingLink>;

/** Website + campaign → the link for the profile's Website button. */
export function WebsiteLinkFields({ state }: { state: TrackingLinkState }) {
  const t = useTranslations('tools.tracking');
  return (
    <div className="tw:flex tw:flex-col tw:gap-3.5">
      <div className="tw:grid tw:grid-cols-1 tw:items-end tw:gap-3.5 tw:sm:grid-cols-2 tw:*:min-w-0">
        <Field label={t('website')}>
          <TextInput type="url" value={state.website} onChange={(e) => state.setWebsite(e.target.value)} />
        </Field>
        <Field label={t('campaign')}>
          <TextInput value={state.campaign} onChange={(e) => state.setCampaign(e.target.value)} />
        </Field>
      </div>
      {state.invalid && (
        <span role="alert" className="tw:text-[13px] tw:text-[#ba493b]">
          {t('invalidUrl')}
        </span>
      )}
      <Output content="utm_link" label={t('result')} value={state.tracked} placeholder={withUtm(t('websiteExample'), state.campaign) ?? ''} />
    </div>
  );
}

/** Place ID (typed, or found with Google's Place ID Finder) → the write-a-review link. */
export function ReviewLinkFields({ state }: { state: TrackingLinkState }) {
  const t = useTranslations('tools.tracking');
  return (
    <div className="tw:flex tw:flex-col tw:gap-3.5">
      {/* Not <Field> (a <label>): the picker's modal must not sit inside a label, or clicks in it would focus this input. */}
      <div className="tw:flex tw:min-w-0 tw:flex-col tw:gap-1.5">
        <label htmlFor="place-id" className="tw:text-[13px] tw:font-semibold tw:text-[#52615c]">
          {t('placeId')}
        </label>
        <div className="tw:relative">
          <input
            id="place-id"
            value={state.placeId}
            onChange={(e) => state.setPlaceId(e.target.value)}
            spellCheck={false}
            className={`${inputClass} tw:pr-12`}
          />
          <PlaceIdPicker onPick={state.setPlaceId} />
        </div>
        <span className="tw:text-xs tw:text-[#8a9691]">{t('placeIdHint')}</span>
      </div>
      <Output content="review_link" label={t('reviewResult')} value={state.reviewLink} placeholder="https://search.google.com/local/writereview?placeid=[Place ID]" />
    </div>
  );
}
