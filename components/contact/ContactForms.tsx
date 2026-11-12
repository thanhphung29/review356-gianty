'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import type { TurnstileInstance } from '@marsidev/react-turnstile';
import { useLocale, useTranslations } from 'next-intl';
import { htmlLang, type Locale } from '@/i18n/routing';
import { env } from '@/lib/env';
import { track } from '@/lib/analytics';
import { cssStyle } from '@/lib/css-style';
import TurnstileField, { getFreshToken } from '@/components/contact/TurnstileField';
import { useClientValue } from '@/lib/use-client';

type Variant = 'A' | 'B';

// One 50/50 bucket per page load (same as the legacy page).
let bucket: Variant | undefined;
const pickVariant = () => (bucket ??= Math.random() < 0.5 ? 'B' : 'A');
type FieldA = 'shop' | 'industry' | 'branches' | 'phone' | 'email';

const PHONE_RE = /^\d{10,11}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Characters stripped from the shop name while typing. */
const SHOP_BAD_CHARS = '<>{}[]|~!@#$%*_=+?/:;"^\\`';
const REDIRECT_SECONDS = 3;

const errorStyle = (msg: string | null) =>
  ({ display: msg ? 'block' : 'none', textAlign: 'center', fontSize: '11px', color: '#ff9d8a', marginTop: '2px' }) as const;

const postJson = (path: string, body: unknown) =>
  fetch(`${env.apiBase}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

/**
 * Contact call-to-action with an A/B test (50/50, picked per page load):
 * - A: full form (shop, industry, branches, phone, email) -> POST {API}/contact
 * - B: phone + referral -> POST {API}/contactB, then redirect to the meo-tools sign-up page.
 */
export default function ContactForms() {
  const t = useTranslations('contact');
  const language = htmlLang[useLocale() as Locale];

  // A is server-rendered; the variant is decided on the client after hydration (as on the legacy page).
  const variant = useClientValue<Variant | null>(pickVariant, null);

  // ---------------- Form A ----------------
  const [errA, setErrA] = useState<string | null>(null);
  const [invalid, setInvalid] = useState<Partial<Record<FieldA, boolean>>>({});
  const [selects, setSelects] = useState({ industry: '', branches: '' });
  const [sending, setSending] = useState(false);
  const [doneA, setDoneA] = useState(false);
  const turnstileA = useRef<TurnstileInstance | undefined>(undefined);

  const inputClass = (name: FieldA) => (invalid[name] ? 'v3-input is-invalid' : 'v3-input');
  const clearInvalid = (name: FieldA) => setInvalid((s) => (s[name] ? { ...s, [name]: false } : s));

  const onShopInput = (e: ChangeEvent<HTMLInputElement>) => {
    clearInvalid('shop');
    if ((e.nativeEvent as InputEvent).isComposing) return;
    const el = e.currentTarget;
    const before = el.value;
    const clean = [...before].filter((c) => !SHOP_BAD_CHARS.includes(c)).join('');
    if (clean === before) return;
    const caret = Math.max(0, (el.selectionStart ?? clean.length) - (before.length - clean.length));
    el.value = clean;
    el.setSelectionRange(caret, caret);
  };

  const onSelect = (name: 'industry' | 'branches') => (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.currentTarget.value;
    setSelects((s) => ({ ...s, [name]: value }));
    clearInvalid(name);
  };

  const submitA = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get('botcheck')) return; // honeypot
    setErrA(null);
    const v = (n: FieldA) => String(data.get(n) ?? '').trim();
    const values = { shop: v('shop'), industry: v('industry'), branches: v('branches'), phone: v('phone'), email: v('email') };
    const phoneBad = !!values.phone && !PHONE_RE.test(values.phone);
    const emailBad = !!values.email && !EMAIL_RE.test(values.email);
    setInvalid({
      shop: !values.shop,
      industry: !values.industry,
      branches: !values.branches,
      phone: !values.phone || phoneBad,
      email: !values.email || emailBad,
    });
    if (Object.values(values).some((x) => !x)) return setErrA(t('formA.errors.required'));
    if (phoneBad) return setErrA(t('formA.errors.invalidPhone'));
    if (emailBad) return setErrA(t('formA.errors.invalidEmail'));
    setSending(true);
    const turnstileToken = await getFreshToken(turnstileA.current);
    if (!turnstileToken) {
      setSending(false);
      return setErrA(t('formA.errors.captcha'));
    }

    try {
      const res = await postJson('/contact', { ...values, language, turnstileToken });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setDoneA(true);
    } catch {
      setSending(false);
      turnstileA.current?.reset(); // tokens are single-use: get a new one for the retry
      setErrA(t('formA.sendError'));
    }
  };

  // ---------------- Form B ----------------
  const [errB, setErrB] = useState<string | null>(null);
  const [phoneBInvalid, setPhoneBInvalid] = useState(false);
  const [doneB, setDoneB] = useState(false);
  // count: seconds left | 'manual': Safari/iOS (popup after a timer is blocked) | 'blocked' | 'hidden'
  const [redirect, setRedirect] = useState<number | 'manual' | 'blocked' | 'hidden'>(REDIRECT_SECONDS);
  const turnstileB = useRef<TurnstileInstance | undefined>(undefined);
  const signupUrl = t('signupUrl');

  const submitB = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get('botcheck')) return;
    setErrB(null);
    const phone = String(data.get('phone') ?? '').trim();
    const referral = String(data.get('referral') ?? '').trim();
    const phoneBad = !!phone && !PHONE_RE.test(phone);
    setPhoneBInvalid(!phone || phoneBad);
    if (!phone) return setErrB(t('formB.errors.required'));
    if (phoneBad) return setErrB(t('formB.errors.invalidPhone'));
    const turnstileToken = await getFreshToken(turnstileB.current);
    if (!turnstileToken) return setErrB(t('formB.errors.captcha'));

    // window.open after a timer is only allowed by Chrome/Firefox; WebKit (Safari, every iOS browser) blocks it.
    const webkit = /Apple/.test(navigator.vendor || '') || /iPad|iPhone|iPod/.test(navigator.userAgent || '');
    setRedirect(webkit ? 'manual' : REDIRECT_SECONDS);
    setDoneB(true);
    postJson('/contactB', { phone, referral, language, formType: 'B', turnstileToken }).catch(() => {});
  };

  // Countdown, then open the sign-up page in a new tab.
  const counting = doneB && typeof redirect === 'number';
  useEffect(() => {
    if (!counting) return;
    let left = REDIRECT_SECONDS;
    const id = setInterval(() => {
      left -= 1;
      if (left > 0) return setRedirect(left);
      clearInterval(id);
      let w: Window | null = null;
      try {
        w = window.open(signupUrl, '_blank');
      } catch {}
      setRedirect(w ? 'hidden' : 'blocked');
    }, 1000);
    return () => clearInterval(id);
  }, [counting, signupUrl]);

  const showB = variant === 'B';
  const countdownText =
    typeof redirect === 'number' ? t('successB.countdown', { n: redirect }) : redirect === 'blocked' ? t('successB.blocked') : '';

  return (
    <div className="contact-actions" style={{ alignItems: 'stretch', width: '100%', maxWidth: '360px' }}>
      <form
        data-cta-form=""
        data-variant="A"
        noValidate
        onSubmit={submitA}
        style={{ display: showB || doneA ? 'none' : 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}
      >
        <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />{' '}
        <input required type="text" name="shop" placeholder={t('formA.shopPlaceholder')} className={inputClass('shop')} onChange={onShopInput} />{' '}
        <select
          defaultValue=""
          required
          name="industry"
          className={inputClass('industry')}
          aria-label={t('formA.industryAria')}
          onChange={onSelect('industry')}
          style={{ color: selects.industry ? '#17231f' : '#7b8883' }}
        >
          <option value="" disabled>
            {t('formA.industryPlaceholder')}
          </option>
          {(['food', 'beauty', 'medical', 'travel', 'retail', 'education', 'repair', 'other'] as const).map((k) => (
            <option key={k}>{t(`formA.industries.${k}`)}</option>
          ))}
        </select>{' '}
        <select
          defaultValue=""
          required
          name="branches"
          className={inputClass('branches')}
          aria-label={t('formA.branchesAria')}
          onChange={onSelect('branches')}
          style={{ color: selects.branches ? '#17231f' : '#7b8883' }}
        >
          <option value="" disabled>
            {t('formA.branchesPlaceholder')}
          </option>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '10+'].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>{' '}
        <input required type="tel" name="phone" placeholder={t('formA.phonePlaceholder')} className={inputClass('phone')} onChange={() => clearInvalid('phone')} />{' '}
        <input required type="email" name="email" placeholder={t('formA.emailPlaceholder')} className={inputClass('email')} onChange={() => clearInvalid('email')} />{' '}
        <TurnstileField id="cf-turnstile-a" marker="data-turnstile" active={variant === 'A' && !doneA} instanceRef={turnstileA} onVerified={() => setErrA(null)} />
        <button type="submit" className="button button-full" disabled={sending} onClick={() => track('cta_click', { cta_location: 'form_a' })}>
          {sending ? t('formA.sending') : t('formA.submit')}
        </button>{' '}
        <span style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,.3)' }}>{t('formA.note')}</span>{' '}
        <div data-cta-error="" style={errorStyle(errA)}>
          {errA}
        </div>
      </form>

      <form
        data-cta-form-b=""
        data-signup-url={signupUrl}
        noValidate
        onSubmit={submitB}
        style={{ display: showB && !doneB ? 'flex' : 'none', flexDirection: 'column', gap: '10px', width: '100%' }}
      >
        <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />{' '}
        <input
          required
          type="tel"
          name="phone"
          placeholder={t('formB.phonePlaceholder')}
          className={phoneBInvalid ? 'v3-input is-invalid' : 'v3-input'}
          onChange={() => setPhoneBInvalid(false)}
        />{' '}
        <input type="text" name="referral" placeholder={t('formB.referralPlaceholder')} className="v3-input" />{' '}
        <TurnstileField id="cf-turnstile-b" marker="data-turnstile-b" active={variant === 'B' && !doneB} instanceRef={turnstileB} onVerified={() => setErrB(null)} />{' '}
        <button type="submit" className="button button-full" onClick={() => track('cta_click', { cta_location: 'form_b' })}>
          {t('formB.submit')}
        </button>{' '}
        <span style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(255,255,255,.4)', lineHeight: '1.6' }}>{t('formB.gmailNote')}</span>{' '}
        <a
          href={t('formB.guideUrl')}
          target="_blank"
          rel="noopener"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', alignSelf: 'center', fontSize: '13px', fontWeight: '700', color: '#E3A73C' }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: '0' }}>
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          <span style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>{t('formB.guideLabel')}</span>
        </a>{' '}
        <div data-cta-error-b="" style={errorStyle(errB)}>
          {errB}
        </div>
      </form>

      <div data-cta-success-b="" style={{ display: doneB ? 'block' : 'none', textAlign: 'center', padding: '20px 0' }}>
        <div style={{ fontSize: '22px', color: '#E3A73C', fontWeight: '700', marginBottom: '8px' }}>{t('successB.title')}</div>
        <div data-redirect-title="" style={{ fontSize: '14px', fontWeight: '700', color: '#0d4640', lineHeight: '1.5', marginBottom: '10px' }}>
          {redirect === 'manual' ? t('successB.titleManual') : t('successB.redirectTitle')}
        </div>
        <div style={{ fontSize: '12px', color: '#5f6e69', lineHeight: '1.6', marginBottom: '14px' }}>{t('successB.gmailNote')}</div>
        <div
          data-redirect-count=""
          style={{ display: redirect === 'manual' || redirect === 'hidden' ? 'none' : undefined, fontSize: '12px', fontWeight: '600', color: '#17231f', marginBottom: '12px' }}
        >
          {countdownText}
        </div>
        <a className="button button-full" href={signupUrl} target="_blank" rel="noopener" data-redirect-now="" onClick={() => setRedirect('hidden')}>
          {t('successB.redirectNow')}
        </a>
      </div>

      <div data-cta-success="" data-variant="A" style={{ display: doneA && !showB ? 'block' : 'none', textAlign: 'center', padding: '20px 0' }}>
        <div style={cssStyle(t('successA.titleStyle'))}>{t('successA.title')}</div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.55)' }} dangerouslySetInnerHTML={{ __html: t.raw('successA.message') }} />
      </div>
    </div>
  );
}
