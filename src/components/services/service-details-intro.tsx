import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import type { services } from "./services-paths-data";
import styles from "./service-details-intro.module.css";

type Service = (typeof services)[number];
const copy = {
  en: { eyebrow: "03 — OVERVIEW", all: ["ALL", "LEVELS"], packages: "View packages", scroll: "Scroll to packages", imageAlt: "Dark gym floor with lime lighting" },
  ar: { eyebrow: "03 — نظرة عامة", all: ["كل", "المستويات"], packages: "عرض الباقات", scroll: "انتقل إلى الباقات", imageAlt: "صالة تدريب بإضاءة خضراء" },
} satisfies Record<AppLocale, { eyebrow: string; all: [string, string]; packages: string; scroll: string; imageAlt: string }>;

export function ServiceDetailsIntro({ service, locale }: { service: Service; locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const title = service.introTitle[locale];
  return (
    <section aria-labelledby="service-intro-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <div className={styles.visual}>
          <Image alt={text.imageAlt} className={styles.image} fill sizes="(max-width: 767px) 350px, 600px" src="/images/service-details/intro.webp" />
          <div aria-hidden="true" className={styles.sticker}><span>{text.all[0]}</span><span>{text.all[1]}</span></div>
        </div>
        <div className={styles.content}>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <h2 className={styles.title} id="service-intro-title"><span>{title[0]}</span><span>{title[1]}</span></h2>
          <h3 className={styles.subtitle}>{service.subtitle[locale]}</h3>
          <p className={styles.body}>{service.detail[locale]}</p>
          <div className={styles.actions}>
            <a className={styles.packagesLink} href="#service-packages">{text.packages}</a>
            <a aria-label={text.scroll} className={styles.downLink} href="#service-packages">↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}
