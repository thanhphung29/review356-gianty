import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

export default function Reassure() {
  const t = useTranslations("reassure");
  return (
    <section className="section tail-partner" style={{ padding: "64px 0", background: "#f7f4ed" }}>
      <div className="shell">
        <Reveal className="section-heading centered" style={{ marginBottom: "32px" }}>
          <span className="kicker">{t("kicker")}</span>
          {" "}
          <h2 className="partner-heading-lines" aria-label={t("headingAria")}>
            <span>{t("headingLine1")}</span>
            <span>{t("headingLine2")}</span>
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "14px" }} className="partner-grid">
          <Reveal className="v3-glass partner-card partner-origin" style={{ borderRadius: "16px", padding: "22px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
              <div style={{ background: "#0d4640", borderRadius: "9px", padding: "6px 11px" }}>
                <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "13px", color: "#E3A73C" }}>Yello</span>
              </div>
              <div>
                <div style={{ fontWeight: "700", fontSize: "15px", color: "#17231f" }}>Yello Inc.</div>
                <div style={{ fontSize: "11px", color: "#66736f" }}>{t("yello.company")}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px", marginBottom: "10px" }}>
              <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "16px", color: "#0d4640" }}>#1</div>
                <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>SNS SaaS Japan</div>
              </div>
              <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "16px", color: "#0d4640" }}>10K+</div>
                <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("yello.locationsLabel")}</div>
              </div>
              <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "16px", color: "#0d4640" }}>12+</div>
                <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("yello.countriesLabel")}</div>
              </div>
            </div>
            <div style={{ fontSize: "12px", color: "#66736f" }} dangerouslySetInnerHTML={{ __html: t.raw("yello.knownAs") }} />
          </Reveal>
          <Reveal delay={80} className="v3-glass partner-card partner-local" style={{ borderRadius: "16px", padding: "22px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <img src="/gianty-logo-footer.png" alt="GIANTY" style={{ height: "22px", width: "auto", opacity: ".85" }} />
              <div>
                <div style={{ fontWeight: "700", fontSize: "15px", color: "rgb(23, 35, 31)" }}>GIANTY</div>
                <div style={{ fontSize: "11px", color: "rgb(102, 115, 111)" }}>{t("gianty.role")}</div>
              </div>
              <a className="partner-gianty-link" href="https://www.gianty.com/" target="_blank" rel="noopener">gianty.com ↗</a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "12px" }} className="partner-local-benefits">
              <span style={{ background: "rgba(13,70,64,.06)", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>{t("gianty.benefits.technical")}</span>
              {" "}
              <span style={{ background: "rgba(13,70,64,.06)", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>{t("gianty.benefits.support")}</span>
              {" "}
              <span style={{ background: "rgba(13,70,64,.06)", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>{t("gianty.benefits.vatInvoice")}</span>
              {" "}
              <span style={{ background: "rgba(13,70,64,.06)", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>{t("gianty.benefits.localPayment")}</span>
            </div>
            <div style={{ fontSize: "12px", color: "#66736f" }}>{t("gianty.footnote")}</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
