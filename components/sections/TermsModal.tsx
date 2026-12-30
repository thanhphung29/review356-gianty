'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useTerms } from '@/components/terms/TermsContext';
import { track } from "@/lib/analytics";

export default function TermsModal() {
  const t = useTranslations("termsModal");
  const { open, setOpen } = useTerms();

  // Escape closes the modal.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <div data-terms-modal="" role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} style={{ display: open ? "flex" : "none", position: "fixed", inset: "0", zIndex: "1000", background: "rgba(11,35,31,.55)", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div data-terms-panel="" style={{ position: "relative", background: "#fff", borderRadius: "18px", maxWidth: "600px", width: "100%", maxHeight: "82vh", display: "flex", flexDirection: "column", overflow: "hidden", paddingBottom: "12px", boxShadow: "0 30px 90px rgba(0,0,0,.35)" }}>
        <button type="button" data-terms-close="" onClick={() => setOpen(false)} aria-label={t("closeAria")} style={{ position: "absolute", top: "14px", right: "14px", zIndex: "2", width: "32px", height: "32px", border: "none", background: "#f0ece2", borderRadius: "50%", fontSize: "18px", lineHeight: "1", color: "#17231f", cursor: "pointer" }}>×</button>
        {" "}
        <div style={{ flexShrink: "0", padding: "26px 30px 16px", borderBottom: "1px solid rgba(13,70,64,.1)" }}>
          <h2 style={{ fontFamily: "var(--font-be-vietnam-pro),sans-serif", fontSize: "22px", fontWeight: "800", color: "#0d4640", margin: "0", textAlign: "center" }}>{t("title")}</h2>
        </div>
        <div style={{ flex: "1", overflowY: "auto", padding: "20px 30px 28px" }}>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("intro.owner")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }} dangerouslySetInnerHTML={{ __html: t.raw("intro.changes") }} />
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("intro.readCarefully")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("intro.acceptance")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("intro.legality")}</p>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("definitions.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }} dangerouslySetInnerHTML={{ __html: t.raw("definitions.domain") }} />
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("definitions.terms")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("definitions.resources")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("definitions.user")}</p>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("ip.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("ip.ownership")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("ip.otherUse")}</p>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("restrictions.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("restrictions.intro")}</p>
          <ul style={{ margin: "0 0 12px", paddingLeft: "20px" }}>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.againstState")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.personalFreedom")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.publicOrder")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.personalData")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.commercialUse")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.viruses")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.automatedAccess")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.interference")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.illegal")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.giantyRights")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("restrictions.items.inappropriate")}</li>
          </ul>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("disclaimer.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("disclaimer.acceptRisk")}</p>
          <ul style={{ margin: "0 0 12px", paddingLeft: "20px" }}>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("disclaimer.accuracy")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("disclaimer.viruses")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("disclaimer.suspension")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("disclaimer.products")}</li>
            <li style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", marginBottom: "6px" }}>{t("disclaimer.thirdPartyLinks")}</li>
          </ul>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("giantyRights.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("giantyRights.modify")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("giantyRights.securityMeasures")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("giantyRights.securityMeasuresData")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("giantyRights.rejectContent")}</p>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("userRights.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("userRights.compliance")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("userRights.acknowledgement")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("userRights.disagree")}</p>
          <div style={{ fontSize: "15px", fontWeight: "700", color: "#17231f", margin: "22px 0 8px" }}>{t("general.heading")}</div>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("general.governingLaw")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }}>{t("general.entireAgreement")}</p>
          <p style={{ fontSize: "13px", lineHeight: "1.7", color: "#66736f", margin: "0 0 12px" }} onClick={(e) => { if ((e.target as HTMLElement).closest('a[href^="mailto:"]')) track("contact_click", { contact_method: "email", contact_location: "terms" }); }} dangerouslySetInnerHTML={{ __html: t.raw("general.contact") }} />
        </div>
      </div>
    </div>
  );
}
