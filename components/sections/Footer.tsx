'use client';

import { useTranslations } from 'next-intl';
import { useTerms } from '@/components/terms/TermsContext';
import { track } from '@/lib/analytics';
import { Link } from '@/i18n/navigation';
import HomeLink from '@/components/ui/HomeLink';

export default function Footer() {
  const t = useTranslations("footer");
  const { setOpen: setTermsOpen } = useTerms();
  return (
    <footer style={{ background: "#0d4640", padding: "48px 20px 28px", position: "relative", zIndex: "1" }} className="tail-footer">
      <div className="shell">
        <div className="v3-footer-cols" style={{ marginBottom: "32px" }}>
          <div className="footer-brand-panel">
            <img src="/review-365-logo-footer.png" width="2400" height="502" alt="Review365" style={{ height: "30px", width: "auto", marginBottom: "12px", opacity: ".7" }} />
            {" "}
            <p style={{ fontSize: "13px", color: "rgba(250,248,245,.4)", lineHeight: "1.7", maxWidth: "240px", marginBottom: "12px" }}>{t("tagline")}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "11px", color: "rgba(250,248,245,.3)" }}>Powered by</span>
              <img src="/gianty-logo.png" alt="GIANTY" style={{ height: "13px", opacity: ".8" }} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "700", color: "rgba(250,248,245,.5)", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: "12px" }}>{t("product.heading")}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <HomeLink hash="solutions" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>{t("product.howItWorks")}</HomeLink>
              {" "}
              <HomeLink hash="results" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>{t("product.results")}</HomeLink>
              {" "}
              <HomeLink hash="plan" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>{t("product.lightPlan")}</HomeLink>
              <Link href="/tools" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>{t("product.tools")}</Link>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "700", color: "rgba(250,248,245,.5)", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: "12px" }}>{t("contactHeading")}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <a href="https://zalo.me/3120150977239370107" target="_blank" rel="noopener" onClick={() => track("zalo_click", { zalo_location: "footer" })} style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>Zalo</a>
              {" "}
              <a href="mailto:review365@gianty.com.vn" onClick={() => track("contact_click", { contact_method: "email", contact_location: "footer" })} style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>Email</a>
              {" "}
              <a href="tel:0362652365" onClick={() => track("contact_click", { contact_method: "phone", contact_location: "footer" })} style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>Hotline</a>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "700", color: "rgba(250,248,245,.5)", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: "12px" }}>{t("socialHeading")}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <a href="https://www.facebook.com/people/Review365-Gi%E1%BA%A3i-Ph%C3%A1p-SEO-Google-Maps/61592147648260/" target="_blank" rel="noopener" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>Facebook</a>
              {" "}
              <a href="https://www.youtube.com/@review365vietnam" target="_blank" rel="noopener" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>YouTube</a>
              {" "}
              <a href="https://www.tiktok.com/@review365vietnam" target="_blank" rel="noopener" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>TikTok</a>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "700", color: "rgba(250,248,245,.5)", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: "12px" }}>{t("aboutHeading")}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <a href="https://www.gianty.com/" target="_blank" rel="noopener" style={{ fontSize: "13px", color: "rgba(250,248,245,.35)" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>GIANTY Vietnam ↗</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(250,248,245,.08)", paddingTop: "18px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px" }} className="footer-bottom">
          <span style={{ fontSize: "11px", color: "rgba(250,248,245,.25)" }}>© 2026 Review365 × GIANTY Vietnam. All rights reserved.</span>
          {" "}
          <a href="#" data-terms-link="" onClick={(e) => { e.preventDefault(); setTermsOpen(true); }} style={{ fontSize: "11px", color: "rgba(250,248,245,.35)", whiteSpace: "nowrap" }} onMouseOver={(e) => { e.currentTarget.style.color='#E3A73C' }} onMouseOut={(e) => { e.currentTarget.style.color='rgba(250,248,245,.35)' }}>{t("terms")}</a>
        </div>
      </div>
    </footer>
  );
}
