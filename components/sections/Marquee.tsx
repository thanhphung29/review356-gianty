import { useTranslations } from 'next-intl';

export default function Marquee() {
  const t = useTranslations("marquee");
  return (
    <section style={{ padding: "40px 0", background: "#f7f4ed", overflow: "hidden" }} className="industry-marquee">
      <div style={{ display: "flex", overflow: "hidden", marginBottom: "10px" }}>
        <div style={{ display: "flex", gap: "10px", animation: "marqueeL 28s linear infinite", whiteSpace: "nowrap", flexShrink: "0" }}>
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.food")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.beauty")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.medical")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.travel")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.retail")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.education")}</span>
          {" "}
          <span style={{ background: "#fff", border: "1px solid rgba(13,70,64,.1)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", fontWeight: "600", color: "#17231f" }}>{t("industries.repair")}</span>
        </div>
      </div>
    </section>
  );
}
