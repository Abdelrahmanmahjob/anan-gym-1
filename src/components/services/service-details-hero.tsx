import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { services } from "./services-paths-data";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./service-details-hero.module.css";

type Service = (typeof services)[number];

const labels = {
  en: { eyebrow: "02 — SERVICES", home: "Home", services: "Services", breadcrumb: "Breadcrumb", level: "All levels", vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY" },
  ar: { eyebrow: "02 — الخدمات", home: "الرئيسية", services: "الخدمات", breadcrumb: "مسار التنقل", level: "كل المستويات", vertical: "تأسس 2026 · الرياض · عنان للاستدامة" },
} satisfies Record<AppLocale, Record<string, string>>;

export function ServiceDetailsHero({ service, locale }: { service: Service; locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = labels[locale];
  const title = service.introTitle[locale];

  return (
    <section className={styles.hero} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.content}>
            <p className={`${styles.eyebrow} ${styles.reveal}`}>{text.eyebrow}</p>
            <h1 className={styles.title}>
              <span className={`${styles.outline} ${styles.reveal}`}>{title[0]}</span>
              <span className={`${styles.filled} ${styles.reveal}`}>{title[1]}</span>
            </h1>
            <nav aria-label={text.breadcrumb} className={`${styles.breadcrumb} ${styles.reveal}`}>
              <Link href="/home">{text.home}</Link><span aria-hidden="true">/</span>
              <Link href="/services">{text.services}</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{service.title[locale]}</span>
            </nav>
          </div>
          <div className={`${styles.visual} ${styles.reveal}`}>
            <div className={styles.photo}><Image alt="" fill priority sizes="(max-width: 767px) 350px, 560px" src={service.heroImage} /></div>
            <div className={styles.tag}>
              <span aria-hidden="true" className={styles.tagIcon}>↑</span>
              <span className={styles.tagText}><strong>{text.level}</strong><small>{service.title[locale]}</small></span>
            </div>
          </div>
          <p aria-hidden="true" className={`${styles.vertical} ${styles.reveal}`}>{text.vertical}</p>
        </div>
      </div>
      <Marquee className={styles.marquee} locale={locale} variant="about" />
    </section>
  );
}
