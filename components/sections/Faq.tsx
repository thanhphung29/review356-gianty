import { useTranslations } from 'next-intl';

export default function Faq() {
  const t = useTranslations("faq");
  return (
    <section className="section faq-section tail-faq" id="faq" style={{ padding: "80px 0" }}>
      <div className="shell faq-grid">
        <div className="faq-title">
          <span className="kicker">{t("kicker")}</span>
          {" "}
          <h2 dangerouslySetInnerHTML={{ __html: t.raw("title") }} />
          <p dangerouslySetInnerHTML={{ __html: t.raw("contactNote") }} />
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary dangerouslySetInnerHTML={{ __html: t.raw("fakeReviews.question") }} />
            <p>{t("fakeReviews.answer")}</p>
          </details>
          <details className="faq-item">
            <summary dangerouslySetInnerHTML={{ __html: t.raw("setup.question") }} />
            <p>{t("setup.answer")}</p>
          </details>
          <details className="faq-item">
            <summary dangerouslySetInnerHTML={{ __html: t.raw("gianty.question") }} />
            <p>{t("gianty.answer")}</p>
          </details>
          <details className="faq-item">
            <summary dangerouslySetInnerHTML={{ __html: t.raw("ranking.question") }} />
            <p>{t("ranking.answer")}</p>
          </details>
          <details className="faq-item">
            <summary dangerouslySetInnerHTML={{ __html: t.raw("whyGianty.question") }} />
            <p style={{ marginBottom: "8px" }} dangerouslySetInnerHTML={{ __html: t.raw("whyGianty.intro") }} />
            <ul style={{ color: "var(--muted)", fontSize: "13px", lineHeight: "1.7", margin: "-10px 20px 22px 30px", paddingLeft: "20px" }}>
              <li style={{ marginBottom: "8px" }} dangerouslySetInnerHTML={{ __html: t.raw("whyGianty.points.language") }} />
              <li style={{ marginBottom: "8px" }} dangerouslySetInnerHTML={{ __html: t.raw("whyGianty.points.payment") }} />
              <li dangerouslySetInnerHTML={{ __html: t.raw("whyGianty.points.localMarket") }} />
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
