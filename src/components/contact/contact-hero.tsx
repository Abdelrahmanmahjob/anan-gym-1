import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./contact-hero.module.css";

const copy = {
  en: {
    eyebrow: "08 — CONTACT", first: "MEET OUR", second: "FITNESS EXPERTS HERE.",
    home: "Home", current: "Contact", breadcrumb: "Breadcrumb",
    location: "Diriyah", region: "RIYADH", vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
    alt: "Training benches and dumbbell racks inside the gym",
  },
  ar: {
    eyebrow: "08 — تواصل معنا", first: "التقِ بخبراء", second: "اللياقة هنا.",
    home: "الرئيسية", current: "تواصل معنا", breadcrumb: "مسار التنقل",
    location: "الدرعية", region: "الرياض", vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
    alt: "مقاعد التدريب ورفوف الدمبل داخل النادي",
  },
} satisfies Record<AppLocale, Record<string, string>>;

// The About Hero uses the same verified C1 image hash.
const photo = "/images/about/hero.webp";

export function ContactHero({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const hasPhoto = existsSync(path.join(process.cwd(), "public", photo));
  return (
    <section className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 className={styles.title}>
              <span className={styles.outline}>{t.first}</span>
              <span className={styles.filled}>{t.second}</span>
            </h1>
            <nav aria-label={t.breadcrumb} className={styles.breadcrumb}>
              {locale === "ar" ? (
                <><span aria-current="page">{t.current}</span><span aria-hidden="true">/</span><Link href="/home">{t.home}</Link></>
              ) : (
                <><Link href="/home">{t.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.current}</span></>
              )}
            </nav>
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              {hasPhoto && <Image src={photo} alt={t.alt} fill priority sizes="(max-width: 767px) 100vw, (max-width: 1099px) 560px, 40vw" />}
            </div>
            <div className={styles.tag}>
              <span className={styles.icon} aria-hidden="true" />
              <span className={styles.tagText}><strong>{t.location}</strong><small>{t.region}</small></span>
            </div>
          </div>
          <p aria-hidden="true" className={styles.vertical}>{t.vertical}</p>
        </div>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
