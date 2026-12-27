import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./hero.module.css";

const copy = {
  en: { eyebrow: "01 — ABOUT", title: ["ABOUT", "US."], current: "About", home: "Home", years: "YEARS OF EXPERIENCE", alt: "Dumbbell racks and training benches in the gym", breadcrumb: "Breadcrumb" },
  ar: { eyebrow: "01 — من نحن", title: ["من", "نحن."], current: "من نحن", home: "الرئيسية", years: "سنوات من الخبرة", alt: "رفوف الدمبل ومقاعد التدريب داخل النادي", breadcrumb: "مسار التنقل" },
} satisfies Record<AppLocale, object>;

export function AboutHero({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section className={styles.hero} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.column}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 className={styles.title}>
              <span className={styles.outline}>{t.title[0]}</span>
              <span className={styles.filled}>{t.title[1]}</span>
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
              <Image src="/images/about/hero.webp" alt={t.alt} fill priority sizes="(max-width: 767px) 100vw, (max-width: 1023px) 560px, 40vw" />
            </div>
            <div className={styles.tag}>
              <span aria-hidden="true" className={styles.star}>★</span>
              <span className={styles.tagText}><bdi dir="ltr">10+</bdi><small>{t.years}</small></span>
            </div>
          </div>
        </div>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
