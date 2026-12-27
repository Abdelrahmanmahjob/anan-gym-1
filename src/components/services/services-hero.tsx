import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./services-hero.module.css";

const copy = {
  en: {
    eyebrow: "02 — SERVICES",
    first: "ELEVATE YOUR",
    second: "WORKOUT EXPERIENCE.",
    home: "Home",
    current: "Services",
    breadcrumb: "Breadcrumb",
    tag: "TRAINING PATHS",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
  },
  ar: {
    eyebrow: "02 — الخدمات",
    first: "ارتقِ بتجربة",
    second: "تمرينك.",
    home: "الرئيسية",
    current: "الخدمات",
    breadcrumb: "مسار التنقل",
    tag: "مسارات تدريب",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
  },
} satisfies Record<AppLocale, Record<string, string>>;

export function ServicesHero({ locale }: { locale: AppLocale }) {
  const text = copy[locale];

  return (
    <section className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.content}>
            <p className={`${styles.eyebrow} ${styles.reveal}`} data-order="1">{text.eyebrow}</p>
            <h1 className={styles.title}>
              <span className={`${styles.outline} ${styles.reveal}`} data-order="2">{text.first}</span>
              <span className={`${styles.filled} ${styles.reveal}`} data-order="3">{text.second}</span>
            </h1>
            <nav aria-label={text.breadcrumb} className={`${styles.breadcrumb} ${styles.reveal}`} data-order="4">
              <Link href="/home">{text.home}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{text.current}</span>
            </nav>
          </div>
          <div className={`${styles.visual} ${styles.reveal}`} data-order="5">
            <div className={styles.photo}>
              <Image alt="" fill priority sizes="(max-width: 767px) 100vw, (max-width: 1023px) 560px, 40vw" src="/images/services/hero.webp" />
            </div>
            <div className={styles.tag}>
              <span aria-hidden="true" className={styles.tagIcon}>↗</span>
              <span className={styles.tagText}><bdi dir="ltr">04</bdi><small>{text.tag}</small></span>
            </div>
          </div>
          <p aria-hidden="true" className={`${styles.vertical} ${styles.reveal}`} data-order="6">{text.vertical}</p>
        </div>
      </div>
      <Marquee className={styles.marquee} locale={locale} variant="about" />
    </section>
  );
}
