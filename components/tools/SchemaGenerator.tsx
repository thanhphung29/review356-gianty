'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Field, Output, TextInput, inputClass } from './ui';

const TYPES = ['LocalBusiness', 'Restaurant', 'CafeOrCoffeeShop', 'BeautySalon', 'DaySpa', 'MedicalClinic', 'Dentist', 'Hotel', 'Store', 'AutoRepair'] as const;
const DAYS = [
  ['Mo', 'Monday'],
  ['Tu', 'Tuesday'],
  ['We', 'Wednesday'],
  ['Th', 'Thursday'],
  ['Fr', 'Friday'],
  ['Sa', 'Saturday'],
  ['Su', 'Sunday'],
] as const;

type Form = Record<'type' | 'name' | 'url' | 'phone' | 'street' | 'city' | 'postal' | 'country' | 'image' | 'priceRange' | 'mapsUrl' | 'opens' | 'closes', string>;

/** Builds schema.org LocalBusiness JSON-LD, omitting empty fields. */
export function buildSchema(f: Form, days: string[]) {
  const clean = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v !== undefined));
  const data = clean({
    '@context': 'https://schema.org',
    '@type': f.type,
    name: f.name.trim(),
    image: f.image.trim(),
    url: f.url.trim(),
    telephone: f.phone.trim(),
    priceRange: f.priceRange.trim(),
    hasMap: f.mapsUrl.trim(),
    address: clean({
      '@type': 'PostalAddress',
      streetAddress: f.street.trim(),
      addressLocality: f.city.trim(),
      postalCode: f.postal.trim(),
      addressCountry: f.country.trim().toUpperCase(),
    }),
    openingHoursSpecification: days.length
      ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS.filter(([d]) => days.includes(d)).map(([, full]) => full), opens: f.opens, closes: f.closes }]
      : undefined,
  });
  return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
}

export default function SchemaGenerator() {
  const t = useTranslations('tools.schema');
  const [f, setF] = useState<Form>({ type: 'LocalBusiness', name: '', url: '', phone: '', street: '', city: '', postal: '', country: 'VN', image: '', priceRange: '', mapsUrl: '', opens: '08:00', closes: '22:00' });
  const [days, setDays] = useState<string[]>(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));
  const text = (k: keyof Form, type = 'text') => <TextInput type={type} value={f[k]} onChange={set(k)} />;

  return (
    <div className="tw:grid tw:gap-8 tw:lg:grid-cols-2 tw:*:min-w-0">
      <div className="tw:grid tw:grid-cols-1 tw:gap-4 tw:sm:grid-cols-2 tw:*:min-w-0">
        <div className="tw:sm:col-span-2">
          <Field label={t('type')}>
            <select className={inputClass} value={f.type} onChange={set('type')}>
              {TYPES.map((ty) => (
                <option key={ty} value={ty}>
                  {t(`types.${ty}`)} ({ty})
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="tw:sm:col-span-2"><Field label={t('name')}>{text('name')}</Field></div>
        <Field label={t('phone')}>{text('phone', 'tel')}</Field>
        <Field label={t('url')}>{text('url', 'url')}</Field>
        <div className="tw:sm:col-span-2"><Field label={t('street')}>{text('street')}</Field></div>
        <Field label={t('city')}>{text('city')}</Field>
        <Field label={t('postal')}>{text('postal')}</Field>
        <Field label={t('country')}>{text('country')}</Field>
        <Field label={t('priceRange')}>{text('priceRange')}</Field>
        <div className="tw:sm:col-span-2"><Field label={t('image')}>{text('image', 'url')}</Field></div>
        <div className="tw:sm:col-span-2"><Field label={t('mapsUrl')}>{text('mapsUrl', 'url')}</Field></div>
        <Field label={t('opens')}>{text('opens', 'time')}</Field>
        <Field label={t('closes')}>{text('closes', 'time')}</Field>
        <fieldset className="tw:min-w-0 tw:sm:col-span-2 tw:m-0 tw:flex tw:flex-wrap tw:gap-2 tw:border-0 tw:p-0">
          <legend className="tw:mb-1.5 tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{t('days')}</legend>
          {DAYS.map(([d]) => {
            const on = days.includes(d);
            return (
              <button
                key={d}
                type="button"
                aria-pressed={on}
                onClick={() => setDays((s) => (on ? s.filter((x) => x !== d) : [...s, d]))}
                className={`tw:cursor-pointer tw:rounded-lg tw:border tw:px-3 tw:py-1.5 tw:text-[13px] tw:font-semibold ${on ? 'tw:border-[#0d4640] tw:bg-[#0d4640] tw:text-white' : 'tw:border-[#0d464033] tw:bg-white tw:text-[#52615c]'}`}
              >
                {t(`dayNames.${d}`)}
              </button>
            );
          })}
        </fieldset>
      </div>
      <Output label={t('result')} value={buildSchema(f, days)} code />
    </div>
  );
}
