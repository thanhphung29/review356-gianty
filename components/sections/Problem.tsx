import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

export default function Problem() {
  const t = useTranslations("problem");
  return (
    <section className="section problem-section decision-section" style={{ padding: "80px 0" }}>
      <div className="shell">
        <Reveal className="section-heading centered" style={{ marginBottom: "44px" }}>
          <span className="kicker">{t("kicker")}</span>
          {" "}
          <h2>{t("title")}</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px", alignItems: "center" }} className="problem-grid decision-grid">
          <Reveal style={{ display: "flex", justifyContent: "center" }} className="decision-map-panel">
            <div style={{ width: "264px", aspectRatio: "9 / 19.5", background: "#1A1A1A", borderRadius: "46px", padding: "9px", boxShadow: "0 28px 70px rgba(13,70,64,.22),0 0 0 1px rgba(255,255,255,.08)", display: "flex" }}>
              <div style={{ position: "relative", flex: "1", display: "flex", flexDirection: "column", background: "#f7f4ed", borderRadius: "38px", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: "9px", left: "50%", transform: "translateX(-50%)", width: "78px", height: "23px", background: "#000", borderRadius: "12px", zIndex: "5" }} />
                <div style={{ background: "#fff", borderBottom: "1px solid #E5DFD3", flexShrink: "0", padding: "0 10px 8px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 8px 7px" }}>
                    <span style={{ fontSize: "10px", color: "#17231f", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600" }}>9:41</span>
                    {" "}
                    <svg width="15" height="8" fill="rgba(27,37,35,.75)" viewBox="0 0 24 16">
                      <rect x="0" y="2" width="18" height="12" rx="3" />
                      <rect x="19" y="5" width="4" height="6" rx="2" />
                      <rect x="1" y="3" width="12" height="10" rx="2" fill="rgba(27,37,35,.35)" />
                    </svg>
                  </div>
                  <div style={{ background: "#F2EDE5", borderRadius: "8px", padding: "7px 10px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg width="10" height="10" fill="none" stroke="rgba(27,37,35,.4)" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8" />
                      <path strokeLinecap="round" d="m21 21-4.35-4.35" />
                    </svg>
                    {" "}
                    <span style={{ fontSize: "10px", color: "rgba(27,37,35,.55)" }}>{t("phone.searchQuery")}</span>
                  </div>
                </div>
                <div style={{ background: "#fff", border: "2px solid #0d4640", margin: "8px 8px 4px", borderRadius: "10px", overflow: "hidden" }}>
                  <div style={{ background: "#0d4640", padding: "3px 8px" }}>
                    <span style={{ fontSize: "8px", fontWeight: "700", color: "#E3A73C", letterSpacing: ".06em" }}>ĐƯỢC ĐỀ XUẤT</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg,#C5A84F,#6B8C5A)", borderRadius: "7px", flexShrink: "0" }} />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "700", color: "#17231f", marginBottom: "2px" }}>Bếp Nhà Mình</div>
                      <div style={{ fontSize: "9px", color: "#E3A73C", fontWeight: "600" }} dangerouslySetInnerHTML={{ __html: "4.8 ★ <span style=\"color:rgba(27,37,35,.4);font-weight:400;\">· 128 review</span>" }} />
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.4)", marginTop: "2px" }}>Phản hồi gần nhất: hôm nay</div>
                    </div>
                  </div>
                </div>
                <div style={{ margin: "0 8px 4px", border: "1px solid #E5DFD3", borderRadius: "10px", background: "#fff" }}>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "#D0CBB8", borderRadius: "7px", flexShrink: "0" }} />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "600", color: "#17231f", marginBottom: "2px" }}>{t("phone.featuredShop")}</div>
                      <div style={{ fontSize: "9px", color: "rgba(27,37,35,.6)" }}>4.2 ★ · 39 review</div>
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.35)", marginTop: "2px" }}>Phản hồi gần nhất: 8 tháng trước</div>
                    </div>
                  </div>
                </div>
                <div style={{ margin: "0 8px 4px", border: "1px solid #E5DFD3", borderRadius: "10px", background: "#fff" }}>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "#C8C2AE", borderRadius: "7px", flexShrink: "0" }} />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "600", color: "#17231f", marginBottom: "2px" }}>Cơm Tấm Sài Gòn</div>
                      <div style={{ fontSize: "9px", color: "rgba(27,37,35,.6)" }}>4.1 ★ · 64 review</div>
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.35)", marginTop: "2px" }}>Phản hồi gần nhất: 4 tháng trước</div>
                    </div>
                  </div>
                </div>
                <div style={{ margin: "0 8px 4px", border: "1px solid #E5DFD3", borderRadius: "10px", background: "#fff" }}>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "#D6CFC0", borderRadius: "7px", flexShrink: "0" }} />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "600", color: "#17231f", marginBottom: "2px" }}>Bún Bò Cô Ba</div>
                      <div style={{ fontSize: "9px", color: "rgba(27,37,35,.6)" }}>4.0 ★ · 45 review</div>
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.35)", marginTop: "2px" }}>Phản hồi gần nhất: 6 tháng trước</div>
                    </div>
                  </div>
                </div>
                <div style={{ margin: "0 8px 4px", border: "1px solid #E5DFD3", borderRadius: "10px", background: "#fff" }}>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "#CDC6B4", borderRadius: "7px", flexShrink: "0" }} />
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "600", color: "#17231f", marginBottom: "2px" }}>Phở Hà Nội 1985</div>
                      <div style={{ fontSize: "9px", color: "rgba(27,37,35,.6)" }}>4.0 ★ · 33 review</div>
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.35)", marginTop: "2px" }}>Phản hồi gần nhất: 9 tháng trước</div>
                    </div>
                  </div>
                </div>
                <div style={{ margin: "0 8px 8px", border: "1px solid #E5DFD3", borderRadius: "10px", background: "#f8f5f0" }}>
                  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
                    <div style={{ width: "36px", height: "36px", background: "#E0D8CC", borderRadius: "7px", flexShrink: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "7px", color: "rgba(27,37,35,.3)" }}>?</span>
                    </div>
                    <div>
                      <div style={{ fontSize: "10px", fontWeight: "600", color: "rgba(27,37,35,.45)", marginBottom: "2px" }}>{t("phone.yourShop")}</div>
                      <div style={{ fontSize: "9px", color: "rgba(27,37,35,.4)" }}>3.9 ★ · 21 review</div>
                      <div style={{ fontSize: "8px", color: "rgba(27,37,35,.3)", marginTop: "2px" }}>Ít thông tin để khách quyết định</div>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "auto", flexShrink: "0", display: "flex", justifyContent: "center", padding: "10px 0 9px" }}>
                  <div style={{ width: "98px", height: "4px", borderRadius: "100px", background: "rgba(27,35,31,.28)" }} />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="decision-copy">
            <p style={{ fontSize: "16px", color: "#66736f", lineHeight: "1.75", marginBottom: "22px" }} className="decision-intro" dangerouslySetInnerHTML={{ __html: t.raw("intro") }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "22px" }} className="decision-steps">
              <div className="prob-item decision-step" style={{ background: "rgba(13,70,64,.04)" }}>
                <div style={{ width: "26px", height: "26px", background: "#0d4640", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "11px", color: "#E3A73C", marginTop: "1px" }} className="decision-marker">
                  <span>1</span>
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", lineHeight: "1.4" }}>{t("checks.visibility.title")}</div>
                  <div style={{ fontSize: "12px", color: "#66736f", marginTop: "3px" }} dangerouslySetInnerHTML={{ __html: t.raw("checks.visibility.stat") }} />
                </div>
              </div>
              <div className="prob-item decision-step" style={{ background: "rgba(186,73,59,.04)" }}>
                <div style={{ width: "26px", height: "26px", background: "#ba493b", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "11px", color: "#fff", marginTop: "1px" }} className="decision-marker">
                  <span>2</span>
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", lineHeight: "1.4" }}>{t("checks.reviews.title")}</div>
                  <div style={{ fontSize: "12px", color: "#66736f", marginTop: "3px" }} dangerouslySetInnerHTML={{ __html: t.raw("checks.reviews.stat") }} />
                </div>
              </div>
              <div className="prob-item decision-step" style={{ background: "rgba(227,167,60,.06)" }}>
                <div style={{ width: "26px", height: "26px", background: "#E3A73C", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "11px", color: "#fff", marginTop: "1px" }} className="decision-marker">
                  <span>3</span>
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", lineHeight: "1.4" }}>{t("checks.replies.title")}</div>
                  <div style={{ fontSize: "12px", color: "#66736f", marginTop: "3px" }} dangerouslySetInnerHTML={{ __html: t.raw("checks.replies.stat") }} />
                </div>
              </div>
            </div>
          </Reveal>
          <div style={{ borderLeft: "3px solid #E3A73C", padding: "14px 16px", background: "rgba(227,167,60,.06)", borderRadius: "0 10px 10px 0", marginBottom: "14px" }} className="decision-outcome">
            <p style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", lineHeight: "1.6", margin: "0" }}>{t("outcome")}</p>
          </div>
          <div className="decision-warning" style={{ background: "rgba(186,73,59,.05)", border: "1.5px solid rgba(186,73,59,.2)", borderRadius: "12px", padding: "14px 16px", display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div style={{ width: "32px", height: "32px", background: "#ba493b", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0", fontSize: "14px", fontWeight: "800", color: "#fff" }}>!</div>
            <div>
              <div style={{ fontSize: "12px", fontWeight: "800", color: "#ba493b", letterSpacing: ".04em", marginBottom: "4px" }}>{t("warning.label")}</div>
              <div style={{ fontSize: "13px", color: "#17231f", lineHeight: "1.65", fontWeight: "500" }} dangerouslySetInnerHTML={{ __html: t.raw("warning.body") }} />
              <div style={{ marginTop: "8px", display: "inline-flex", alignItems: "center", gap: "5px", background: "#0d4640", borderRadius: "6px", padding: "5px 10px" }}>
                <svg width="12" height="12" viewBox="0 0 20 20" fill="#E3A73C">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
                {" "}
                <span style={{ fontSize: "11px", fontWeight: "700", color: "#E3A73C" }}>{t("warning.badge")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
