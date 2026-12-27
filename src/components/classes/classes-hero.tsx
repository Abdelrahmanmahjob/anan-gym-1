import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Marquee } from "@/components/design-system/marquee";
import type { AppLocale } from "@/i18n/routing";
import styles from "./classes-page.module.css";

const copy = {
  en: { eyebrow: "03 — CLASSES", title: ["UPCOMING", "CLASSES."], home: "Home", current: "Classes", today: "TODAY", vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY", alt: "Treadmill and training equipment in the ANAN gym" },
  ar: { eyebrow: "03 — الحصص", title: ["الحصص", "القادمة."], home: "الرئيسية", current: "الحصص", today: "اليوم", vertical: "تأسس 2026 · الرياض · عنان للاستدامة", alt: "جهاز مشي ومعدات تدريب داخل نادي عنان" },
} satisfies Record<AppLocale, object>;

export function ClassesHero({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section aria-labelledby="classes-page-title" className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.heroFrame}>
        <div className={styles.heroRow}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 className={styles.heroTitle} id="classes-page-title"><span className={styles.outline}>{t.title[0]}</span><span className={styles.accent}>{t.title[1]}</span></h1>
            <nav aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"} className={styles.breadcrumb}>
              {locale === "ar" ? <><span aria-current="page">{t.current}</span><span aria-hidden="true">/</span><Link href="/home">{t.home}</Link></> : <><Link href="/home">{t.home}</Link><span aria-hidden="true">/</span><span aria-current="page">{t.current}</span></>}
            </nav>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroPhoto}><Image alt={t.alt} fill priority sizes="(max-width: 767px) 100vw, (max-width: 1023px) 560px, 40vw" src="/images/classes/hero.webp" /></div>
            <div className={styles.todayTag}><span aria-hidden="true" className={styles.tagMark}>•</span><span className={styles.tagText}><bdi dir="ltr">19 Dec</bdi><small>{t.today}</small></span></div>
          </div>
        </div>
        <p aria-hidden="true" className={styles.vertical}>{t.vertical}</p>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
