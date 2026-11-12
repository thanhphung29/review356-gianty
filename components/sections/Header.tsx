'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import HomeLink from '@/components/ui/HomeLink';
import type { Locale } from '@/i18n/routing';
import { track } from '@/lib/analytics';

const NAV = [
  { href: '#solutions', key: 'nav.howItWorks' },
  { href: '#results', key: 'nav.successStories' },
  { href: '#plan', key: 'nav.plans' },
  { href: '#partner', key: 'nav.partnership' },
  { href: '#faq', key: 'nav.faq' },
] as const;

const LANGS: { code: Locale; label: string; flag: string; name: string }[] = [
  { code: 'vi', label: 'VI', flag: '/vietnam-flag.webp', name: 'Tiếng Việt' },
  { code: 'en', label: 'EN', flag: '/united-kingdom-flag.webp', name: 'English' },
  { code: 'jp', label: 'JP', flag: '/japan-flag.webp', name: '日本語' },
];

const MOBILE_BREAKPOINT = 980;

/** Highlights the desktop nav link whose section crosses the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const visible: Record<string, boolean> = {};
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (visible[e.target.id] = e.isIntersecting));
        setActive(sections.find((s) => visible[s.id])?.id ?? null);
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const SECTION_IDS = NAV.map((n) => n.href.slice(1));

export default function Header() {
  const t = useTranslations('header');
  const locale = useLocale() as Locale;
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const router = useRouter();
  const pathname = usePathname();

  // Close the language dropdown on any outside click.
  useEffect(() => {
    if (!langOpen) return;
    const close = () => setLangOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  // Mobile menu: close on outside click, Escape (refocus the toggle) and when resizing to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const switchLanguage = (code: Locale) => {
    setLangOpen(false);
    if (code === locale) return;
    // Client-side navigation: only the translated RSC payload is fetched; no full page reload.
    router.replace(pathname, { locale: code, scroll: false });
  };

  const langOptionStyle = (active: boolean): CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    padding: '9px 14px',
    background: active ? 'rgba(13,70,64,.05)' : 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: active ? 700 : 600,
    color: active ? '#0d4640' : '#17231f',
    textAlign: 'left',
  });

  const onTools = pathname.startsWith('/tools');
  const navLinks = (withActive: boolean) => (
    <>
      {NAV.map((n, i) => (
        <Fragment key={n.href}>
          {i > 0 && ' '}
          <HomeLink hash={n.href.slice(1)} className={withActive && activeSection === n.href.slice(1) ? 'active' : undefined}>
            {t(n.key)}
          </HomeLink>
        </Fragment>
      ))}{' '}
      <Link href="/tools" className={withActive && onTools ? 'active' : undefined}>
        {t('nav.tools')}
      </Link>
    </>
  );

  return (
    <header ref={headerRef} className={menuOpen ? 'site-header is-open' : 'site-header'} data-nav="">
      <div className="nav-shell">
        <HomeLink className="brand" hash="top">
          <img src="/review-365-logo.png" width="150" height="32" alt="Review365" />
        </HomeLink>{' '}
        <nav className="desktop-nav">{navLinks(true)}</nav>
        <div style={{ position: 'relative' }} data-lang-wrap="">
          <button
            type="button"
            data-lang-trigger=""
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            onClick={(e) => {
              e.stopPropagation();
              setLangOpen((o) => !o);
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '5px', background: '#f7f4ed', border: '1px solid rgba(13,70,64,.15)', borderRadius: '8px', padding: '6px 10px', fontSize: '12px', fontWeight: '700', color: '#0d4640', cursor: 'pointer', transition: 'all .2s' }}
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
            </svg>{' '}
            <span data-lang-label="">{t('currentLanguage')}</span>{' '}
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>{' '}
          <div
            data-lang-dropdown=""
            style={{ display: langOpen ? 'block' : 'none', position: 'absolute', top: 'calc(100%+6px)', right: '0', background: '#fff', border: '1px solid rgba(13,70,64,.12)', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 8px 24px rgba(13,70,64,.12)', zIndex: '100', minWidth: '100px' }}
          >
            {LANGS.map((l, i) => {
              const active = l.code === locale;
              return (
                <Fragment key={l.code}>
                  {i > 0 && ' '}
                  <button
                    type="button"
                    data-lang-opt={l.label}
                    style={langOptionStyle(active)}
                    onClick={() => switchLanguage(l.code)}
                    onMouseOver={active ? undefined : (e) => (e.currentTarget.style.background = 'rgba(13,70,64,.04)')}
                    onMouseOut={active ? undefined : (e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <img src={l.flag} alt="" width="15" height="10" className="lang-flag" />
                    {l.name}
                  </button>
                </Fragment>
              );
            })}
          </div>
        </div>{' '}
        <HomeLink className="button button-small" hash="contact" onClick={() => track('cta_click', { cta_location: 'header' })}>
          {t('cta')}
        </HomeLink>{' '}
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          data-nav-toggle=""
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((o) => !o);
          }}
        >
          <span />
        </button>
      </div>
      <div
        className="mobile-nav"
        id="mobile-nav"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setMenuOpen(false);
        }}
      >
        <nav className="mobile-links" data-mobile-links="">
          {navLinks(false)}
        </nav>
        <div className="mobile-cta">
          <HomeLink className="button" hash="contact" data-mobile-cta="" onClick={() => track('cta_click', { cta_location: 'header' })}>
            {t('cta')}
          </HomeLink>
        </div>
      </div>
    </header>
  );
}
