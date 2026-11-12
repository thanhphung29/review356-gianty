import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import ShareButton from '@/components/ui/ShareButton';

export default function Partner() {
  const t = useTranslations("partner");
  return (
    <section className="section partner-section" id="partner" style={{ padding: "80px 0", background: "#f7f4ed" }}>
      <div className="shell">
        <Reveal className="section-heading centered" style={{ marginBottom: "36px" }}>
          <span className="kicker">{t("kicker")}</span>
          {" "}
          <h2>{t("title")}</h2>
          <p>{t("subtitle")}</p>
        </Reveal>
        <div className="recruit-grid">
          <Reveal highlightOnHash className="recruit-card" id="partner-sales">
            <div className="recruit-head">
              <span className="recruit-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                  <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.54l.34.24a5.83 5.83 0 0 0 6.9 0l.34-.24" />
                  <path d="m21 3 1 11h-2" />
                  <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
                  <path d="M3 4h8" />
                </svg>
              </span>
              {" "}
              <div>
                <h3>{t("salesPartner.title")}</h3>
                <p className="recruit-tagline">{t("salesPartner.tagline")}</p>
              </div>
              {" "}
              <ShareButton target="partner-sales" aria-label={t("salesPartner.copyLinkAria")}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span className="share-tip" role="status" aria-live="polite">{t("linkCopied")}</span>
              </ShareButton>
            </div>
            <ul className="recruit-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("salesPartner.benefits.commission")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("salesPartner.benefits.flexibleHours")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("salesPartner.benefits.training")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("salesPartner.benefits.audience")}
              </li>
            </ul>
            {" "}
            <a href="https://forms.gle/DeYBGVUtyzErAkdt5" target="_blank" rel="noopener" className="recruit-cta">
              <span>{t("salesPartner.cta")}</span>
              <span className="recruit-arrow" aria-hidden="true">→</span>
            </a>
          </Reveal>
          <Reveal delay={80} highlightOnHash className="recruit-card" id="partner-intern" data-accent="gold">
            <div className="recruit-head">
              <span className="recruit-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              </span>
              {" "}
              <div>
                <h3>{t("intern.title")}</h3>
                <p className="recruit-tagline">{t("intern.tagline")}</p>
              </div>
              {" "}
              <ShareButton target="partner-intern" aria-label={t("intern.copyLinkAria")}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span className="share-tip" role="status" aria-live="polite">{t("linkCopied")}</span>
              </ShareButton>
            </div>
            <ul className="recruit-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("intern.benefits.location")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("intern.benefits.learning")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("intern.benefits.commission")}
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {t("intern.benefits.fullTime")}
              </li>
            </ul>
            {" "}
            <a href="https://forms.gle/Z9gHf8SdxhRss3AT8" target="_blank" rel="noopener" className="recruit-cta">
              <span>{t("intern.cta")}</span>
              <span className="recruit-arrow" aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
