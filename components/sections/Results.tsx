import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

export default function Results() {
  const t = useTranslations("results");
  return (
    <section className="section case-results" id="results" style={{ padding: "80px 0", background: "#fff" }}>
      <div className="shell">
        <Reveal className="section-heading centered" style={{ marginBottom: "40px" }}>
          <span className="kicker kicker-light" style={{ color: "#0d4640" }}>{t("title")}</span>
          {" "}
          <h2>{t("subtitle")}</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }} data-cs-grid="">
          <Reveal className="v3-glass case-study-card case-support" style={{ borderRadius: "16px", overflow: "hidden" }}>
            <div style={{ height: "120px" }} className="case-cover">
              <img src="/cua-hang.webp" alt={t("utage.imageAlt")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ padding: "18px 20px 20px" }} className="case-body">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "14px", alignItems: "flex-start" }} className="case-head">
                <div>
                  <div style={{ fontFamily: "var(--font-be-vietnam-pro),sans-serif", fontWeight: "800", fontSize: "16px", color: "#17231f", marginBottom: "3px" }}>UTAGE Yokocho</div>
                  <div style={{ fontSize: "11px", color: "#66736f" }}>{t("utage.location")}</div>
                </div>
                {" "}
                <span style={{ background: "rgba(13,70,64,.07)", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: "700", color: "#0d4640", flexShrink: "0" }}>{t("utage.category")}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px", marginBottom: "11px" }} className="case-stats">
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>327</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("utage.reviewsLabel")}</div>
                </div>
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>22.73%</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("utage.clickRateLabel")}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }} className="case-outcomes">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("utage.keyword")}</span>
                  <span style={{ background: "rgba(45,138,88,.1)", border: "1px solid rgba(45,138,88,.2)", borderRadius: "20px", padding: "2px 8px", fontSize: "9px", fontWeight: "700", color: "#2d8a58" }}>
                    <span className="case-before">{"#12 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" #04"}</span>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("utage.impressionsLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>13,114</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("utage.menuClicksLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>
                    <span className="case-before">{"1,520 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" 2,775"}</span>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("utage.directionsLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>
                    <span className="case-before">{"780 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" 1,125"}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal className="v3-glass case-study-card case-support" style={{ borderRadius: "16px", overflow: "hidden" }}>
            <div style={{ height: "120px" }} className="case-cover">
              <img src="/cs-emo.webp" alt="cs-emo" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ padding: "18px 20px 20px" }} className="case-body">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "14px", alignItems: "flex-start" }} className="case-head">
                <div>
                  <div style={{ fontFamily: "var(--font-be-vietnam-pro),sans-serif", fontWeight: "800", fontSize: "16px", color: "#17231f", marginBottom: "3px" }}>{"EMO. Hair & Beauty"}</div>
                  <div style={{ fontSize: "11px", color: "#66736f" }}>{t("eng.location")}</div>
                </div>
                {" "}
                <span style={{ background: "rgba(13,70,64,.07)", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: "700", color: "#0d4640", flexShrink: "0" }}>{t("eng.category")}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px", marginBottom: "11px" }} className="case-stats">
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>705</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("eng.reviewsLabel")}</div>
                </div>
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>15.97%</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("eng.clickRateLabel")}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }} className="case-outcomes">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{"\"beauty salon\" HCM"}</span>
                  <span style={{ background: "rgba(45,138,88,.1)", border: "1px solid rgba(45,138,88,.2)", borderRadius: "20px", padding: "2px 8px", fontSize: "9px", fontWeight: "700", color: "#2d8a58" }}>
                    <span className="case-before">{t("noRank")}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" #01"}</span>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("eng.directionsLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>
                    <span className="case-before">{"0 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" 767"}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="v3-glass case-study-card case-support" style={{ borderRadius: "16px", overflow: "hidden" }}>
            <div style={{ height: "120px" }} className="case-cover">
              <img src="/cs-naruto.webp" alt="cs-naruto" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ padding: "18px 20px 20px" }} className="case-body">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "14px", alignItems: "flex-start" }} className="case-head">
                <div>
                  <div style={{ fontFamily: "var(--font-be-vietnam-pro),sans-serif", fontWeight: "800", fontSize: "16px", color: "#17231f", marginBottom: "3px" }}>{t("naruto.name")}</div>
                  <div style={{ fontSize: "11px", color: "#66736f" }}>{t("naruto.location")}</div>
                </div>
                {" "}
                <span style={{ background: "rgba(13,70,64,.07)", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: "700", color: "#0d4640", flexShrink: "0" }}>{t("naruto.category")}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px", marginBottom: "11px" }} className="case-stats">
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>2,478</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("naruto.reviewsLabel")}</div>
                </div>
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>318K</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("naruto.impressionsLabel")}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }} className="case-outcomes">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{"\"shibuya halal restaurant\""}</span>
                  <span style={{ background: "rgba(45,138,88,.1)", border: "1px solid rgba(45,138,88,.2)", borderRadius: "20px", padding: "2px 8px", fontSize: "9px", fontWeight: "700", color: "#2d8a58" }}>
                    <span className="case-before">{t("noRank")}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" #06"}</span>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("naruto.directionsLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>
                    <span className="case-before">{"0 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" 7,130"}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={160} className="v3-glass case-study-card case-support" style={{ borderRadius: "16px", overflow: "hidden" }}>
            <div style={{ height: "120px" }} className="case-cover">
              <img src="/cs-morimoto.webp" alt="cs-morimoto" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ padding: "18px 20px 20px" }} className="case-body">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "14px", alignItems: "flex-start" }} className="case-head">
                <div>
                  <div style={{ fontFamily: "var(--font-be-vietnam-pro),sans-serif", fontWeight: "800", fontSize: "16px", color: "#17231f", marginBottom: "3px" }}>{t("morimoto.name")}</div>
                  <div style={{ fontSize: "11px", color: "#66736f" }}>{t("morimoto.location")}</div>
                </div>
                {" "}
                <span style={{ background: "rgba(13,70,64,.07)", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: "700", color: "#0d4640", flexShrink: "0" }}>{t("morimoto.category")}</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "7px", marginBottom: "11px" }} className="case-stats">
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>1,136</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("morimoto.reviewsLabel")}</div>
                </div>
                <div style={{ background: "#f7f4ed", borderRadius: "8px", padding: "10px" }} className="case-stat-box">
                  <div style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600", fontSize: "20px", color: "#17231f", lineHeight: "1" }}>153K</div>
                  <div style={{ fontSize: "10px", color: "#66736f", marginTop: "2px" }}>{t("morimoto.impressionsLabel")}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }} className="case-outcomes">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("morimoto.keyword")}</span>
                  <span style={{ background: "rgba(45,138,88,.1)", border: "1px solid rgba(45,138,88,.2)", borderRadius: "20px", padding: "2px 8px", fontSize: "9px", fontWeight: "700", color: "#2d8a58" }}>
                    <span className="case-before">{t("noRank")}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" #03"}</span>
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 9px", background: "#f7f4ed", borderRadius: "6px" }} className="case-outcome">
                  <span style={{ fontSize: "11px", color: "#66736f" }}>{t("morimoto.menuClicksLabel")}</span>
                  <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontSize: "11px", fontWeight: "600", color: "#0d4640" }}>
                    <span className="case-before">{"0 "}</span>
                    <span className="case-arrow">→</span>
                    <span className="case-after">{" 5,877"}</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
