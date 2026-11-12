import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import TrackedLink from '@/components/ui/TrackedLink';

export default function Plan() {
  const t = useTranslations("plan");
  return (
    <section className="section plan-section tail-plan" id="plan">
      <div className="shell">
        <Reveal className="section-heading centered">
          <span className="kicker">{t("planName")}</span>
          {" "}
          <h2 dangerouslySetInnerHTML={{ __html: t.raw("intro.title") }} />
        </Reveal>
        <Reveal delay={80} className="plan-grid">
          <div className="plan-intro tail-plan-intro">
            <span className="plan-label">{t("intro.getStarted")}</span>
            {" "}
            <h3 style={{ color: "#fff", margin: "16px 0 12px", fontSize: "22px", lineHeight: "1.3" }}>{t("intro.description")}</h3>
            <p style={{ color: "rgba(255,255,255,.65)", fontSize: "14px", lineHeight: "1.7", marginBottom: "20px" }}>{t("intro.setupNote")}</p>
            <div className="plan-badges">
              <span style={{ background: "rgba(227,167,60,.2)", color: "#E3A73C", borderRadius: "8px", padding: "7px 12px", fontSize: "12px", fontWeight: "700" }}>{t("intro.badges.noFakeReviews")}</span>
              {" "}
              <span style={{ background: "rgba(227,167,60,.2)", color: "#E3A73C", borderRadius: "8px", padding: "7px 12px", fontSize: "12px", fontWeight: "700" }}>{t("intro.badges.vatInvoice")}</span>
              {" "}
              <span style={{ background: "rgba(227,167,60,.2)", color: "#E3A73C", borderRadius: "8px", padding: "7px 12px", fontSize: "12px", fontWeight: "700" }}>{t("intro.badges.vietnameseSupport")}</span>
            </div>
            <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", gap: "8px" }}>
              <img src="/gianty-logo.png" alt="GIANTY" style={{ height: "14px", opacity: ".7" }} />
              {" "}
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,.4)" }}>{t("intro.operatedBy")}</span>
            </div>
          </div>
          <div className="plan-card tail-plan-card">
            <div className="plan-card-head">
              <div>
                <small style={{ fontSize: "10px", fontWeight: "800", letterSpacing: ".08em", color: "#66736f" }}>{t("planName")}</small>
                <h3 style={{ margin: "4px 0 0", fontSize: "26px", color: "#17231f", fontFamily: "var(--font-be-vietnam-pro),sans-serif" }}>{t("card.badge")}</h3>
              </div>
            </div>
            <div style={{ background: "#f7f4ed", borderRadius: "10px", padding: "12px 14px", margin: "14px 0", display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="15" height="15" fill="none" stroke="#66736f" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {" "}
              <span style={{ fontSize: "14px", fontWeight: "600", color: "#17231f" }}>{t("card.savingsNote")}</span>
            </div>
            <div style={{ padding: "4px 0 16px" }} className="plan-feature-grid">
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.gbp.title")}</div>
                  <div className="feat-tip">{t("features.gbp.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.qr.title")}</div>
                  <div className="feat-tip">{t("features.qr.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.keywords.title")}</div>
                  <div className="feat-tip">{t("features.keywords.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.autoPost.title")}</div>
                  <div className="feat-tip">{t("features.autoPost.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.replyDrafts.title")}</div>
                  <div className="feat-tip">{t("features.replyDrafts.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.dashboard.title")}</div>
                  <div className="feat-tip">{t("features.dashboard.detail")}</div>
                </div>
              </div>
              <div className="feat-row">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.brandPrompt.title")}</div>
                  <div className="feat-tip">{t("features.brandPrompt.detail")}</div>
                </div>
              </div>
              <div className="feat-row" style={{ borderBottom: "none" }}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="#2d8a58" style={{ flexShrink: "0", marginTop: "1px" }}>
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <div>
                  <div style={{ fontSize: "14px", color: "#17231f" }}>{t("features.support.title")}</div>
                  <div className="feat-tip">{t("features.support.detail")}</div>
                </div>
              </div>
            </div>
            {" "}
            <TrackedLink event="cta_click" params={{ cta_location: "pricing" }} className="button button-full" href="#contact">{t("card.cta")}</TrackedLink>
            {" "}
            <p className="plan-note">{t("card.note")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
