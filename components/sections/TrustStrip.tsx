import { useTranslations } from 'next-intl';
import CountUp from '@/components/ui/CountUp';

export default function TrustStrip() {
  const t = useTranslations("trustStrip");
  return (
    <section className="trust-strip" aria-label="Số liệu Review365">
      <div className="v3-trust-grid">
        <div className="v3-trust-item">
          <CountUp className="v3-trust-num" value={t("locations.value")} />
          <div className="v3-trust-label">{t("locations.label")}</div>
        </div>
        <div className="v3-trust-item">
          <div className="v3-trust-num">50K+</div>
          <div className="v3-trust-label">{t("reviews.label")}</div>
        </div>
        <div className="v3-trust-item">
          <div className="v3-trust-num">12+</div>
          <div className="v3-trust-label">{t("countries.label")}</div>
        </div>
        <div className="v3-trust-item" style={{ borderRight: "none" }}>
          <div className="v3-trust-num">{t("goLive.value")}</div>
          <div className="v3-trust-label">{t("goLive.label")}</div>
        </div>
      </div>
    </section>
  );
}
