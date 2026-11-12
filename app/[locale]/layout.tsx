import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import { notFound } from 'next/navigation';
import { routing, htmlLang, ogLocale, type Locale } from '@/i18n/routing';
import { env } from '@/lib/env';
import { fontFamilyStyle, fontVariables } from '../fonts';
import '@/lib/fontawesome';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const path = (l: Locale) => (l === routing.defaultLocale ? '/' : `/${l}`);

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const m = ((await getMessages({ locale })) as { meta: Record<string, string> }).meta;
  const url = `${env.siteUrl}${path(locale)}`;
  const image = `${env.siteUrl}/thumb-op.png`;
  return {
    metadataBase: new URL(env.siteUrl),
    title: m.title,
    description: m.description,
    // Icons come from the file conventions app/favicon.ico, app/icon.png, app/apple-icon.png.
    alternates: {
      canonical: url,
      languages: {
        vi: `${env.siteUrl}/`,
        en: `${env.siteUrl}/en`,
        ja: `${env.siteUrl}/jp`,
        'x-default': `${env.siteUrl}/`,
      },
    },
    openGraph: {
      type: 'website',
      locale: ogLocale[locale],
      url,
      title: m['og:title'],
      description: m['og:description'],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: m['og:title'], description: m['og:description'], images: [image] },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={htmlLang[locale]} className={fontVariables} style={fontFamilyStyle}>
      <head>
        {/* Scroll-reveal content starts hidden; keep it visible when JavaScript is disabled. */}
        <noscript>
          <style>{`.contact-card,.recruit-card,[class*="case-study-card"],.section-heading,.plan-grid,.decision-map-panel,.decision-copy,.partner-card{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        <Script id="oai-pixel" strategy="afterInteractive">{`!function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f)}(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:"ANXS4KQMwgFn7VUB7HYNBs",debug:true});`}</Script>
      </body>
      {/* Google Analytics 4 (gtag.js) via @next/third-parties: loaded after hydration. */}
      {env.gaId && <GoogleAnalytics gaId={env.gaId} />}
    </html>
  );
}
