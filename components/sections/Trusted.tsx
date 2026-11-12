import { useTranslations } from 'next-intl';

export default function Trusted() {
  const t = useTranslations("trusted");
  return (
    <section className="section trusted-sec journey-section" id="trusted">
      <div className="shell">
        <div className="trusted-head">
          <span className="trusted-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            {t("kicker")}
          </span>
          {" "}
          <h2 className="trusted-title">{t("title")}</h2>
          <p className="trusted-sub">{t("subtitle")}</p>
        </div>
        <div className="trusted-grid">
          <div className="trusted-card" data-accent="blue">
            <div className="tc-head">
              <span className="tc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                  <path d="M7 2v20" />
                  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                </svg>
              </span>
              <div>
                <div className="tc-title">{t("food.title")}</div>
                <div className="tc-desc">{t("food.tagline")}</div>
              </div>
            </div>
            <div className="tc-items">
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/M2-Cafe.webp" alt="M2 Luxury Shisha Cafe" loading="lazy" />
                </div>
                <span className="tc-name">M2 Luxury Shisha Cafe</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Naruto-Restaurant.webp" alt="Halal Wagyu NARUTO" loading="lazy" />
                </div>
                <span className="tc-name">Halal Wagyu NARUTO</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Yakiniku%20Queue%20Miya.webp" alt="Yakiniku Queue Miya" loading="lazy" />
                </div>
                <span className="tc-name">Yakiniku Queue Miya</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Izakaya%20Shinsuke.webp" alt="Izakaya Shinsuke" loading="lazy" />
                </div>
                <span className="tc-name">Izakaya Shinsuke</span>
              </div>
            </div>
          </div>
          <div className="trusted-card" data-accent="purple">
            <div className="tc-head">
              <span className="tc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="6" r="3" />
                  <path d="M8.12 8.12 12 12" />
                  <path d="M20 4 8.12 15.88" />
                  <circle cx="6" cy="18" r="3" />
                  <path d="M14.8 14.8 20 20" />
                </svg>
              </span>
              <div>
                <div className="tc-title">{t("beauty.title")}</div>
                <div className="tc-desc">{t("beauty.tagline")}</div>
              </div>
            </div>
            <div className="tc-items">
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Rezard%20spa.webp" alt="ReZARD Head Spa" loading="lazy" />
                </div>
                <span className="tc-name">ReZARD Head Spa</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Momi%20no%20Takumi.webp" alt="Momi no Takumi" loading="lazy" />
                </div>
                <span className="tc-name">Momi no Takumi</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Loraine%20Brow.webp" alt="Loraine Brow" loading="lazy" />
                </div>
                <span className="tc-name">Loraine Brow</span>
              </div>
            </div>
          </div>
          <div className="trusted-card" data-accent="green">
            <div className="tc-head">
              <span className="tc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 2v2" />
                  <path d="M5 2v2" />
                  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
                  <path d="M8 15a6 6 0 0 0 12 0v-3" />
                  <circle cx="20" cy="10" r="2" />
                </svg>
              </span>
              <div>
                <div className="tc-title">{t("medical.title")}</div>
                <div className="tc-desc">{t("medical.tagline")}</div>
              </div>
            </div>
            <div className="tc-items">
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Mori%20Clinic.webp" alt="Mori Dental Clinic" loading="lazy" />
                </div>
                <span className="tc-name">Mori Dental Clinic</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Tune%20Clinic%20Ebisu%20.webp" alt="Tune Clinic Ebisu" loading="lazy" />
                </div>
                <span className="tc-name">Tune Clinic Ebisu</span>
              </div>
            </div>
          </div>
          <div className="trusted-card" data-accent="orange">
            <div className="tc-head">
              <span className="tc-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
                  <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
                  <path d="M12 4v6" />
                  <path d="M2 18h20" />
                </svg>
              </span>
              <div>
                <div className="tc-title">{t("hospitality.title")}</div>
                <div className="tc-desc">{t("hospitality.tagline")}</div>
              </div>
            </div>
            <div className="tc-items">
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/G.O.A.T.%20Glamping%20%26%20Sauna.webp" alt="G.O.A.T. Glamping & Sauna" loading="lazy" />
                </div>
                <span className="tc-name">{"G.O.A.T Glamping & Sauna"}</span>
              </div>
              <div className="tc-cell">
                <div className="tc-item tc-logo">
                  <img src="/logo/Anshin%20Shiroari.webp" alt="Anshin Shiroari" loading="lazy" />
                </div>
                <span className="tc-name">Anshin Shiroari</span>
              </div>
            </div>
          </div>
        </div>
        <div className="trusted-foot">
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
          </span>
          {t("closing")}
        </div>
      </div>
    </section>
  );
}
