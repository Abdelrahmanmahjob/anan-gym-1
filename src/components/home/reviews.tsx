import type { AppLocale } from "@/i18n/routing";
import { ReviewsCarousel } from "./reviews-carousel";
import styles from "./reviews.module.css";

const copy = {
  en: { eyebrow: "07 — REVIEWS", first: "MEMBERS", second: "IN MOTION.", count: "★★★★★  ·  380+ REVIEWS" },
  ar: { eyebrow: "07 — آراء الأعضاء", first: "أعضاء", second: "لا يتوقفون.", count: "★★★★★  ·  أكثر من 380 تقييمًا" },
} as const;

export function Reviews({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = copy[locale];

  return (
    <section aria-labelledby="reviews-title" className={styles.section} data-locale={locale} data-node-id={isArabic ? "34:415" : "26:118"} dir={isArabic ? "rtl" : "ltr"} id="reviews">
      <div className={styles.stage}>
      <div className={styles.headingGroup}>
        <p className={styles.eyebrow} data-home-motion="fade">{text.eyebrow}</p>
        <h2 id="reviews-title" data-home-motion="start"><span>{text.first}</span><span>{text.second}</span></h2>
      </div>
      <div className={styles.rating} data-home-motion="focus">
        <strong>4.9</strong>
        <span>{text.count}</span>
      </div>
      <ReviewsCarousel locale={locale} />
      </div>
    </section>
  );
}
