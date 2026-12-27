import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import type { services } from "./services-paths-data";
import styles from "./service-details-packages.module.css";

type Service = (typeof services)[number];
const copy = {
  en: { eyebrow: "04 — PACKAGES", title: ["SERVICE", "PACKAGES."], description: "These packages are separate from gym membership plans.", enquire: "Enquire", currency: "Saudi riyals" },
  ar: { eyebrow: "04 — الباقات", title: ["باقات", "الخدمة."], description: "هذه الباقات مستقلة عن خطط عضوية النادي.", enquire: "استفسار", currency: "ريال سعودي" },
} satisfies Record<AppLocale, { eyebrow: string; title: [string, string]; description: string; enquire: string; currency: string }>;

export function ServiceDetailsPackages({ service, locale }: { service: Service; locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const packages = service.packages[locale];

  return (
    <section aria-labelledby="service-packages-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"} id="service-packages">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>{text.eyebrow}</p><h2 className={styles.title} id="service-packages-title"><span>{text.title[0]}</span><span>{text.title[1]}</span></h2></div>
          <p className={styles.description}><strong>{service.title[locale]}.</strong> {text.description}</p>
        </header>
        <div className={styles.grid}>
          {packages.map((item, index) => (
            <article className={styles.card} data-featured={index === 1} key={item.name}>
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p aria-label={`${item.price} ${text.currency} ${item.suffix}`} className={styles.price}>
                <bdi>{item.price}</bdi><Image alt="" aria-hidden="true" className={styles.riyal} height={23} src="/icons/saudi-riyal.svg" width={23} /><span>{item.suffix}</span>
              </p>
              <div aria-hidden="true" className={styles.divider} />
              <p className={styles.feature}><span aria-hidden="true">✓</span>{item.feature}</p>
              <span className={styles.enquire}>{text.enquire}<span aria-hidden="true">{isArabic ? "←" : "→"}</span></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
