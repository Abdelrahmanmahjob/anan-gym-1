import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import styles from "./legal-hero.module.css";

export type LegalPage = "terms" | "privacy";

const copy = {
  terms: {
    en: {
      eyebrow: "09 — TERMS & CONDITIONS",
      first: "TERMS &",
      second: "CONDITIONS.",
      current: "Terms & Conditions",
    },
    ar: {
      eyebrow: "09 — الشروط والأحكام",
      first: "الشروط",
      second: "والأحكام.",
      current: "الشروط والأحكام",
    },
  },
  privacy: {
    en: {
      eyebrow: "10 — PRIVACY POLICY",
      first: "PRIVACY",
      second: "POLICY.",
      current: "Privacy Policy",
    },
    ar: {
      eyebrow: "10 — سياسة الخصوصية",
      first: "سياسة",
      second: "الخصوصية.",
      current: "سياسة الخصوصية",
    },
  },
} satisfies Record<LegalPage, Record<AppLocale, Record<string, string>>>;

const photos = {
  terms: {
    src: "/images/terms-conditions/hero.webp",
    en: "Training benches and dumbbell racks inside the gym",
    ar: "مقاعد التدريب ورفوف الدمبل داخل النادي",
  },
  privacy: {
    src: "/images/privacy-policy/hero.webp",
    en: "Indoor gym turf lane with training equipment",
    ar: "مسار عشب داخلي مع معدات التدريب في النادي",
  },
};

export function LegalHero({
  locale,
  page,
}: {
  locale: AppLocale;
  page: LegalPage;
}) {
  const t = copy[page][locale];
  const ar = locale === "ar";
  const photo = photos[page];
  return (
    <section
      className={styles.hero}
      dir={ar ? "rtl" : "ltr"}
      aria-labelledby="legal-title"
    >
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h1 className={styles.title} id="legal-title">
              <span className={styles.outline}>{t.first}</span>
              <span className={styles.filled}>{t.second}</span>
            </h1>
            <nav
              className={styles.breadcrumb}
              aria-label={ar ? "مسار التنقل" : "Breadcrumb"}
            >
              <Link href="/home">{ar ? "الرئيسية" : "Home"}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t.current}</span>
            </nav>
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Image
                src={photo.src}
                alt={photo[locale]}
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1099px) 560px, 40vw"
              />
            </div>
            <div className={styles.tag}>
              <span className={styles.icon} aria-hidden="true" />
              <span className={styles.tagText}>
                <strong>05</strong>
                <small>{ar ? "أقسام" : "SECTIONS"}</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <Marquee locale={locale} frame="A" variant="about" />
    </section>
  );
}
