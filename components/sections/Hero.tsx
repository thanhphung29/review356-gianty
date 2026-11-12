import { useTranslations } from 'next-intl';
import HeroVideo from '@/components/hero/HeroVideo';
import TrackedLink from '@/components/ui/TrackedLink';

export default function Hero() {
  const t = useTranslations("hero");
  return (
    <section className="hero section" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" />
            <span className="eb-text" dangerouslySetInnerHTML={{ __html: t.raw("eyebrow") }} />
          </div>
          <h1 dangerouslySetInnerHTML={{ __html: t.raw("title") }} />
          <p className="hero-lead">{t("lead")}</p>
          <div className="hero-actions">
            <a className="text-link" href="#solutions" dangerouslySetInnerHTML={{ __html: t.raw("howItWorksLink") }} />
          </div>
          <div className="promise-row">
            <span dangerouslySetInnerHTML={{ __html: t.raw("promise.noFakeReviews") }} />
            {" "}
            <span dangerouslySetInnerHTML={{ __html: t.raw("promise.realCustomers") }} />
          </div>
          {" "}
          <TrackedLink event="cta_click" params={{ cta_location: "hero" }} className="demo-cta cta-pc" href="#contact">{t("cta")}</TrackedLink>
          {" "}
          <p className="demo-micro cta-pc">{t("ctaNote")}</p>
        </div>
        <div className="hero-demo">
          <div className="demo-badge" dangerouslySetInnerHTML={{ __html: t.raw("demoBadge") }} />
          <div id="frame-pc">
            <HeroVideo />
            <img src="/pc.webp" alt="Demo Review365" width="650" height="493" style={{ display: "block", width: "100%", height: "auto", position: "relative", pointerEvents: "none" }} />
          </div>
          {" "}
          <TrackedLink event="cta_click" params={{ cta_location: "hero" }} className="demo-cta cta-mb" href="#contact">{t("cta")}</TrackedLink>
          {" "}
          <p className="demo-micro cta-mb">{t("ctaNote")}</p>
        </div>
      </div>
    </section>
  );
}
