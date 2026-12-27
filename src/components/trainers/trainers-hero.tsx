import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Marquee } from "@/components/design-system/marquee";
import type { AppLocale } from "@/i18n/routing";
import styles from "./trainers-hero.module.css";

const copy = {
  en: {
    eyebrow: "04 — TRAINERS",
    title: ["MEET THE", "TEAM."],
    home: "Home",
    current: "Trainers",
    breadcrumb: "Breadcrumb",
    tag: "Coaches",
    brand: "ANAN SUSTAINABILITY",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
    alt: "Training at the ANAN gym",
  },
  ar: {
    eyebrow: "04 — المدربون",
    title: ["تعرّف على", "الفريق."],
    home: "الرئيسية",
    current: "المدربون",
    breadcrumb: "مسار التنقل",
    tag: "المدربون",
    brand: "Anan Sustainability",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
    alt: "التدريب داخل نادي عنان",
  },
} satisfies Record<
  AppLocale,
  {
    eyebrow: string;
    title: string[];
    home: string;
    current: string;
    breadcrumb: string;
    tag: string;
    brand: string;
    vertical: string;
    alt: string;
  }
>;

export function TrainersHero({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section
      aria-labelledby="trainers-hero-title"
      className={styles.hero}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 className={styles.title} id="trainers-hero-title">
              <span className={styles.outline}>{t.title[0]}</span>
              <span className={styles.accent}>{t.title[1]}</span>
            </h1>
            <nav aria-label={t.breadcrumb} className={styles.breadcrumb}>
              <Link href="/home">{t.home}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t.current}</span>
            </nav>
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Image
                alt={t.alt}
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1099px) 560px, 40vw"
                src="/images/home/trainers/omar-haddad.webp"
              />
            </div>
            <div className={styles.tag}>
              <span aria-hidden="true" className={styles.icon}>
                •
              </span>
              <span className={styles.tagCopy}>
                <strong>{t.tag}</strong>
                <small dir="ltr">{t.brand}</small>
              </span>
            </div>
          </div>
        </div>
        <p aria-hidden="true" className={styles.vertical}>
          {t.vertical}
        </p>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
