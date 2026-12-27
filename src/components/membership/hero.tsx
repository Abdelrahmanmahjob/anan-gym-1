import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./hero.module.css";

const copy = {
  en: {
    eyebrow: "06 — PACKAGES", title: ["MEMBERSHIP", "PACKAGES."],
    home: "Home", current: "Packages", breadcrumb: "Breadcrumb",
    tag: "MONTHLY PLANS", alt: "Dumbbell racks and training benches in the gym",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
  },
  ar: {
    eyebrow: "06 — الباقات", title: ["باقات", "العضوية."],
    home: "الرئيسية", current: "الباقات", breadcrumb: "مسار التنقل",
    tag: "خطط شهرية", alt: "رفوف الدمبل ومقاعد التدريب داخل النادي",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
  },
} satisfies Record<AppLocale, { title: [string, string] } & Record<string, string | string[]>>;

export function MembershipHero({ locale }: { locale: AppLocale }) {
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
            <nav className={styles.breadcrumb} aria-label={t.breadcrumb}>
              <Link href="/home">{t.home}</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{t.current}</span>
            </nav>
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Image src="/images/about/hero.webp" alt={t.alt} fill priority sizes="(max-width: 767px) 100vw, 40vw" />
            </div>
            <div className={styles.tag}>
              <span className={styles.star} aria-hidden="true">•</span>
              <span className={styles.tagText}><bdi dir="ltr">03</bdi><small>{t.tag}</small></span>
            </div>
          </div>
          <p className={styles.vertical} aria-hidden="true">{t.vertical}</p>
        </div>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
