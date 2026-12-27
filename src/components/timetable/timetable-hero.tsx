import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Marquee } from "@/components/design-system/marquee";
import type { AppLocale } from "@/i18n/routing";
import { weekRange } from "./timetable-data";
import styles from "./timetable-hero.module.css";

const copy = {
  en: { eyebrow: "03 — TIMETABLE", title: ["CLASS", "TIMETABLE."], home: "Home", classes: "Classes", current: "Timetable", breadcrumb: "Breadcrumb", week: "THIS WEEK", vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY", alt: "Gym training space" },
  ar: { eyebrow: "03 — الجدول", title: ["جدول", "الحصص."], home: "الرئيسية", classes: "الحصص", current: "الجدول", breadcrumb: "مسار التنقل", week: "هذا الأسبوع", vertical: "تأسس 2026 · الرياض · عنان للاستدامة", alt: "مساحة التدريب داخل النادي" },
} satisfies Record<AppLocale, object>;

export function TimetableHero({ locale, weekStart }: { locale: AppLocale; weekStart: string }) {
  const t = copy[locale];
  return <section aria-labelledby="timetable-hero-title" className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"}>
    <div className={styles.frame}>
      <div className={styles.row}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.title} id="timetable-hero-title"><span className={styles.outline}>{t.title[0]}</span><span>{t.title[1]}</span></h1>
          <nav aria-label={t.breadcrumb} className={styles.breadcrumb}>
            <Link href="/home">{t.home}</Link><span aria-hidden="true">/</span><Link href="/classes">{t.classes}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.current}</span>
          </nav>
        </div>
        <div className={styles.visual}>
          <div className={styles.photo}><Image alt={t.alt} fill priority sizes="(max-width: 767px) 100vw, (max-width: 1099px) 560px, 40vw" src="/images/timetable/hero.webp" /></div>
          <div className={styles.tag}><span aria-hidden="true" className={styles.icon}>•</span><span><strong><bdi>{weekRange(weekStart, locale, true)}</bdi></strong><small>{t.week}</small></span></div>
        </div>
      </div>
      <p aria-hidden="true" className={styles.vertical}>{t.vertical}</p>
    </div>
    <Marquee locale={locale} variant="about" />
  </section>;
}
