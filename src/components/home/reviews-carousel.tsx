"use client";

import type { AppLocale } from "@/i18n/routing";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { reviews } from "./reviews-data";
import styles from "./reviews.module.css";

const mobileRating = {
  en: "★★★★★  4.9 · 380+ reviews",
  ar: "★★★★★  4.9 · أكثر من 380 تقييمًا",
} as const;

export function ReviewsCarousel({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic);
  return (
    <div
      aria-label={isArabic ? "آراء الأعضاء" : "Member reviews"}
      className={styles.carousel}
      data-dragging={isDragging}
      data-node-id={isArabic ? "112:2523" : "111:2130"}
      dir={isArabic ? "rtl" : "ltr"}
      onPointerDown={dragHandlers.onPointerDown}
      onPointerMove={dragHandlers.onPointerMove}
      onPointerUp={dragHandlers.onPointerUp}
      onPointerCancel={dragHandlers.onPointerCancel}
      onLostPointerCapture={dragHandlers.onLostPointerCapture}
      role="region"
      tabIndex={0}
    >
      <div className={styles.track}>
        {reviews[locale].map((review, index) => (
          <article className={styles.card} data-inverse={index % 2 === 1} key={review.name} data-home-motion="rise" data-motion-order={index % 3}>
            <p className={styles.mobileRating}>{mobileRating[locale]}</p>
            <p className={styles.stars} aria-label={isArabic ? "خمسة نجوم" : "Five stars"}>★★★★★</p>
            <blockquote>
              <span className={styles.desktopQuote}>{review.quote}</span>
              <span className={styles.mobileQuote}>{review.mobileQuote ?? review.quote}</span>
            </blockquote>
            <footer>
              <strong>{review.name}</strong>
              <span>{review.tenure}</span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
