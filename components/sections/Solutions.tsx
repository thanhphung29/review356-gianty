'use client';

import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

export default function Solutions() {
  const t = useTranslations("solutions");
  // Active journey step: clicking (or Enter/Space on) a card shows the matching phone screen.
  // Same styles the legacy setupSimulator() applied imperatively.
  const [active, setActive] = useState(0);
  const cardProps = (i: number) => ({
    className: i === active ? "journey-card is-active" : "journey-card",
    "aria-pressed": i === active,
    style: {
      background: "#fff",
      border: i === active ? "2px solid #0d4640" : "2px solid transparent",
      borderRadius: "16px",
      padding: "20px 18px",
      cursor: "pointer",
      transition: "all .2s",
      boxShadow: i === active ? "0 8px 32px rgba(13,70,64,.12)" : "0 2px 12px rgba(13,70,64,.07)",
    } as CSSProperties,
    onClick: () => setActive(i),
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActive(i);
      }
    },
  });
  const screenStyle = (i: number): CSSProperties => ({
    position: "absolute",
    inset: "0",
    padding: "14px",
    transition: "opacity .35s,transform .35s",
    opacity: i === active ? "1" : "0",
    transform: i === active ? "translateX(0)" : "translateX(20px)",
    pointerEvents: i === active ? "auto" : "none",
  });
  return (
    <section className="section journey-section" id="solutions" style={{ padding: "80px 0", background: "#f7f4ed" }}>
      <div className="shell">
        <Reveal className="section-heading centered" style={{ marginBottom: "44px" }}>
          <span className="kicker">{t("kicker")}</span>
          {" "}
          <h2>{t("title")}</h2>
          <p>{t("subtitle")}</p>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px", alignItems: "start" }} data-sim-grid="">
          <div style={{ display: "flex", justifyContent: "center" }} data-sim-phone-wrap="">
            <div style={{ width: "220px", aspectRatio: "9 / 19.5", borderRadius: "48px", boxShadow: "0 32px 80px rgba(13,70,64,.28),0 0 0 1px rgba(255,255,255,.12),inset 0 1px 0 rgba(255,255,255,.18)", position: "sticky", top: "90px", display: "flex" }}>
              <div style={{ position: "absolute", left: "-3px", top: "88px", width: "3px", height: "26px", background: "rgba(255,255,255,.2)", borderRadius: "2px 0 0 2px" }} />
              <div style={{ position: "absolute", right: "-3px", top: "72px", width: "3px", height: "52px", background: "rgba(255,255,255,.15)", borderRadius: "0 2px 2px 0" }} />
              <div style={{ background: "#0A0A0A", borderRadius: "40px", padding: "7px", overflow: "hidden", flex: "1", display: "flex" }}>
                <div style={{ background: "#f7f4ed", borderRadius: "33px", overflow: "hidden", position: "relative", flex: "1" }}>
                  <div style={{ position: "absolute", top: "9px", left: "50%", transform: "translateX(-50%)", width: "78px", height: "23px", background: "#000", borderRadius: "12px", zIndex: "7" }} />
                  <div style={{ position: "absolute", top: "0", left: "0", right: "0", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 18px 7px", zIndex: "6" }}>
                    <span style={{ fontSize: "10px", color: "#17231f", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "600" }}>9:41</span>
                    {" "}
                    <svg width="15" height="8" fill="rgba(27,37,35,.75)" viewBox="0 0 24 16">
                      <rect x="0" y="2" width="18" height="12" rx="3" />
                      <rect x="19" y="5" width="4" height="6" rx="2" />
                      <rect x="1" y="3" width="12" height="10" rx="2" fill="rgba(27,37,35,.35)" />
                    </svg>
                  </div>
                  <div data-sim-screen="0" style={screenStyle(0)}>
                    <div className="thuhut-shots">
                      <div className="thuhut-track">
                        <img src="/thuhut1.webp" alt={t("attract.surveyImageAlt")} />
                        {" "}
                        <img src="/thuhut2.webp" alt={t("attract.reviewImageAlt")} />
                      </div>
                    </div>
                  </div>
                  <div data-sim-screen="1" style={screenStyle(1)}>
                    <div className="chamsoc-shot">
                      <img src="/chamsoc.webp" alt={t("nurture.replyImageAlt")} />
                    </div>
                  </div>
                  <div data-sim-screen="2" style={screenStyle(2)}>
                    <div style={{ background: "#fff3f1", border: "1.5px solid rgba(186,73,59,.25)", borderRadius: "10px", padding: "10px", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                        <div style={{ width: "28px", height: "28px", background: "#ba493b", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "13px", color: "#fff", flexShrink: "0" }}>!</div>
                        <div>
                          <div style={{ fontSize: "8px", fontWeight: "700", color: "#ba493b" }}>Cần xử lý ngay</div>
                          <div style={{ fontSize: "8px", color: "#17231f", fontWeight: "600" }}>Phát hiện review 1★ bất thường</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <div style={{ background: "#fff", borderRadius: "6px", padding: "5px 8px", fontSize: "8px", color: "#17231f", display: "flex", alignItems: "center", gap: "5px" }} dangerouslySetInnerHTML={{ __html: "<span style=\"background:#0d4640;color:#fff;border-radius:3px;padding:1px 4px;font-size:7px;font-weight:700;\">1</span>Kiểm tra chính sách Google" }} />
                        <div style={{ background: "#fff", borderRadius: "6px", padding: "5px 8px", fontSize: "8px", color: "#17231f", display: "flex", alignItems: "center", gap: "5px" }} dangerouslySetInnerHTML={{ __html: "<span style=\"background:#0d4640;color:#fff;border-radius:3px;padding:1px 4px;font-size:7px;font-weight:700;\">2</span>Chuẩn bị phản hồi chuyên nghiệp" }} />
                        <div style={{ background: "#fff", borderRadius: "6px", padding: "5px 8px", fontSize: "8px", color: "#17231f", display: "flex", alignItems: "center", gap: "5px" }} dangerouslySetInnerHTML={{ __html: "<span style=\"background:#0d4640;color:#fff;border-radius:3px;padding:1px 4px;font-size:7px;font-weight:700;\">3</span>Theo dõi khiếu nại" }} />
                      </div>
                    </div>
                    <div style={{ background: "#e8f5ee", border: "1px solid rgba(45,138,88,.2)", borderRadius: "10px", padding: "9px", display: "flex", alignItems: "center", gap: "7px" }}>
                      <span style={{ width: "7px", height: "7px", background: "#2d8a58", borderRadius: "50%", flexShrink: "0" }} />
                      {" "}
                      <span style={{ fontSize: "8px", color: "#2d8a58", fontWeight: "600" }}>Đang được GIANTY hỗ trợ</span>
                    </div>
                    <div style={{ marginTop: "8px", background: "#fff", borderRadius: "10px", padding: "10px" }}>
                      <div style={{ fontSize: "8px", color: "#66736f", marginBottom: "5px" }}>Điểm đánh giá hôm nay</div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                        <span style={{ fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "20px", color: "#17231f" }}>4.7</span>
                        <span style={{ fontSize: "11px", color: "#E3A73C" }}>★</span>
                        <span style={{ fontSize: "8px", color: "#2d8a58", fontWeight: "700" }}>Ổn định</span>
                      </div>
                      <div style={{ height: "4px", background: "#f0ebe3", borderRadius: "2px", marginTop: "5px" }}>
                        <div style={{ height: "100%", width: "82%", background: "linear-gradient(90deg,#0d4640,#E3A73C)", borderRadius: "2px" }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", display: "flex", justifyContent: "center", padding: "9px 0 8px", zIndex: "6" }}>
                    <div style={{ width: "88px", height: "4px", borderRadius: "100px", background: "rgba(27,35,31,.28)" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div data-sim-card="0" role="button" tabIndex={0} {...cardProps(0)}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ width: "36px", height: "36px", background: "#E3A73C", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "13px", color: "#fff", flexShrink: "0" }} className="journey-step-marker">
                  <span>01</span>
                </div>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: "800", letterSpacing: ".08em", textTransform: "uppercase", color: "#0d4640" }}>{t("attract.label")}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: "800", color: "#17231f", margin: "2px 0 0", lineHeight: "1.2" }}>{t("attract.title")}</h3>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#66736f", lineHeight: "1.65", margin: "0" }} className="journey-flow">
                <span className="flow-node">{t("attract.flow.scanQr")}</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node">{t("attract.flow.answerSurvey")}</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node">{t("attract.flow.aiDraft")}</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node">{t("attract.flow.postToMaps")}</span>
              </p>
            </div>
            <div data-sim-card="1" role="button" tabIndex={0} {...cardProps(1)}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ width: "36px", height: "36px", background: "#0d4640", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "13px", color: "#E3A73C", flexShrink: "0" }} className="journey-step-marker">
                  <span>02</span>
                </div>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: "800", letterSpacing: ".08em", textTransform: "uppercase", color: "#66736f" }}>{t("nurture.label")}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: "800", color: "#17231f", margin: "2px 0 0", lineHeight: "1.2" }}>{t("nurture.title")}</h3>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#66736f", lineHeight: "1.65", margin: "0" }}>{t("nurture.description")}</p>
            </div>
            <div data-sim-card="2" role="button" tabIndex={0} {...cardProps(2)}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <div style={{ width: "36px", height: "36px", background: "#ba493b", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-ibm-plex-mono),monospace", fontWeight: "700", fontSize: "13px", color: "#fff", flexShrink: "0" }} className="journey-step-marker">
                  <span>03</span>
                </div>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: "800", letterSpacing: ".08em", textTransform: "uppercase", color: "#66736f" }}>{t("protect.label")}</div>
                  <h3 style={{ fontSize: "17px", fontWeight: "800", color: "#17231f", margin: "2px 0 0", lineHeight: "1.2" }}>{t("protect.title")}</h3>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#66736f", lineHeight: "1.65", margin: "0" }}>{t("protect.description")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
