import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';
import ContactForms from '@/components/contact/ContactForms';

export default function Contact() {
  const t = useTranslations("contact");
  return (
    <section className="contact-section tail-contact" id="contact">
      <div className="shell">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <span className="kicker kicker-light" style={{ color: "#E3A73C" }}>{t("kicker")}</span>
            {" "}
            <h2 style={{ color: "#fff", margin: "16px 0 12px" }} dangerouslySetInnerHTML={{ __html: t.raw("title") }} />
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: "15px", lineHeight: "1.7", marginBottom: "20px" }}>{t("description")}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,.4)" }}>{t("perks.noCreditCard")}</span>
              {" "}
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,.4)" }}>{t("perks.sameDayReply")}</span>
            </div>
          </div>
          <ContactForms />
        </Reveal>
      </div>
    </section>
  );
}
