'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Field, TextInput, inputClass } from './ui';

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

export type Form = Record<
  'type' | 'name' | 'url' | 'phone' | 'street' | 'city' | 'postal' | 'country' | 'image' | 'priceRange' | 'mapsUrl' | 'opens' | 'closes',
  string
>;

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
      ? [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: DAYS.filter(([d]) => days.includes(d)).map(([, full]) => full),
            opens: f.opens,
            closes: f.closes,
          },
        ]
      : undefined,
  });
  return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
}

const EMPTY: Form = {
  type: 'LocalBusiness',
  name: '',
  url: '',
  phone: '',
  street: '',
  city: '',
  postal: '',
  country: 'VN',
  image: '',
  priceRange: '',
  mapsUrl: '',
  opens: '08:00',
  closes: '22:00',
};
const ALL_DAYS = DAYS.map(([d]) => d as string);

/** Form state + generated code. `filled` = the visitor has typed something (until then show a dimmed sample). */
export function useSchema() {
  const [f, setF] = useState<Form>(EMPTY);
  const [days, setDays] = useState<string[]>(ALL_DAYS);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));
  const toggleDay = (d: string) => setDays((s) => (s.includes(d) ? s.filter((x) => x !== d) : [...s, d]));
  const filled = (['name', 'url', 'phone', 'street', 'city', 'postal', 'image', 'priceRange', 'mapsUrl'] as const).some((k) => f[k].trim());
  // differs from the pre-filled values (GA `form_changed`)
  const changed = (Object.keys(EMPTY) as (keyof Form)[]).some((k) => f[k] !== EMPTY[k]) || days.length !== ALL_DAYS.length;
  return { f, set, days, toggleDay, filled, changed, code: buildSchema(f, days) };
}
export type SchemaState = ReturnType<typeof useSchema>;

/** Sample business (tools.schema.examples) as JSON-LD: the dimmed placeholder of the code block. */
export function useSchemaSample() {
  const t = useTranslations('tools.schema.examples');
  return buildSchema(
    {
      ...EMPTY,
      type: 'CafeOrCoffeeShop',
      name: t('name'),
      url: t('url'),
      phone: t('phone'),
      street: t('street'),
      city: t('city'),
      postal: t('postal'),
      priceRange: t('priceRange'),
    },
    ALL_DAYS,
  );
}

/** The schema form: 2 field columns (fits the guide's step panel), opening days as round gold toggles. */
/** Same chevron as the home page contact form selects (#contact select.v3-input). */
const SELECT_STYLE = {
  appearance: 'none',
  WebkitAppearance: 'none',
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2366736f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 14px center',
  backgroundSize: '18px 18px',
  paddingRight: '40px',
} as const;

export function SchemaFields({ state }: { state: SchemaState }) {
  const t = useTranslations('tools.schema');
  const ex = useTranslations('tools.schema.examples');
  const { f, set, days, toggleDay } = state;
  const text = (k: keyof Form, type = 'text') => <TextInput type={type} value={f[k]} onChange={set(k)} placeholder={ex.has(k) ? ex(k) : undefined} />;

  return (
    <div className="tw:grid tw:grid-cols-1 tw:gap-3.5 tw:sm:grid-cols-2 tw:*:min-w-0">
      <div className="tw:sm:col-span-2">
        <Field label={t('type')}>
          <select className={inputClass} style={SELECT_STYLE} value={f.type} onChange={set('type')}>
            {TYPES.map((ty) => (
              <option key={ty} value={ty}>
                {t(`types.${ty}`)} ({ty})
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="tw:sm:col-span-2">
        <Field label={t('name')}>{text('name')}</Field>
      </div>
      <Field label={t('phone')}>{text('phone', 'tel')}</Field>
      <Field label={t('url')}>{text('url', 'url')}</Field>
      <div className="tw:sm:col-span-2">
        <Field label={t('street')}>{text('street')}</Field>
      </div>
      <Field label={t('city')}>{text('city')}</Field>
      <Field label={t('postal')}>{text('postal')}</Field>
      <Field label={t('country')}>{text('country')}</Field>
      <Field label={t('priceRange')}>{text('priceRange')}</Field>
      <div className="tw:sm:col-span-2">
        <Field label={t('image')}>{text('image', 'url')}</Field>
      </div>
      <div className="tw:sm:col-span-2">
        <Field label={t('mapsUrl')}>{text('mapsUrl', 'url')}</Field>
      </div>
      <Field label={t('opens')}>{text('opens', 'time')}</Field>
      <Field label={t('closes')}>{text('closes', 'time')}</Field>
      {/* Opening days: 7 round toggles, selected = the site's gold (--gold #e3a73c, teal text like .button-gold). */}
      <fieldset className="tw:m-0 tw:min-w-0 tw:border-0 tw:p-0 tw:sm:col-span-2">
        <legend className="tw:mb-1.5 tw:p-0 tw:text-[13px] tw:font-semibold tw:text-[#52615c]">{t('days')}</legend>
        {/* desktop: always one row (7 equal columns, circles shrink to fit the narrow step panel) */}
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-1.5 tw:sm:gap-2 tw:lg:grid tw:lg:grid-cols-7 tw:lg:gap-1.5">
          {DAYS.map(([d]) => {
            const on = days.includes(d);
            return (
              <button
                key={d}
                type="button"
                aria-pressed={on}
                onClick={() => toggleDay(d)}
                // font inline: the legacy unlayered rule button{font:inherit} beats Tailwind's font utilities
                style={{
                  fontFamily: 'var(--font-be-vietnam-pro), sans-serif',
                  fontSize: 13,
                  fontWeight: 700,
                }}
                className={`tw:inline-flex tw:size-9 tw:shrink-0 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-full tw:border tw:border-solid tw:p-0 tw:transition-colors tw:duration-200 tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-[#c68b22] tw:sm:size-[40px] tw:lg:aspect-square tw:lg:h-auto tw:lg:w-full tw:lg:max-w-10 ${
                  on
                    ? 'tw:border-[#e3a73c] tw:bg-[#e3a73c] tw:text-[#0d4640] tw:shadow-[0_6px_14px_rgba(227,167,60,.32)] tw:hover:border-[#f0b84f] tw:hover:bg-[#f0b84f]'
                    : 'tw:border-[#0d464033] tw:bg-white tw:text-[#8a9691] tw:hover:border-[#e3a73c] tw:hover:text-[#c68b22]'
                }`}
              >
                {t(`dayNames.${d}`)}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
