"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type UIEvent } from "react";
import type { AppLocale } from "@/i18n/routing";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { trainers, type TrainerId } from "./trainers-data";
import styles from "./trainers.module.css";

const copy = {
  en: {
    eyebrow: "04 — TRAINERS",
    heading: ["COACHES WHO", "MOVE WITH YOU."],
    note: "All coaches are certified and run a free intro session with every new member.",
    carousel: "Trainers",
    slide: "Trainer",
    pagination: "Choose trainer slide",
  },
  ar: {
    eyebrow: "04 — المدربون",
    heading: ["مدربون", "يتحركون معك."],
    note: "جميع مدربينا معتمدون، ويقدمون جلسة تعريفية مجانية لكل عضو جديد.",
    carousel: "المدربون",
    slide: "المدرب",
    pagination: "اختيار شريحة المدربين",
  },
} satisfies Record<AppLocale, {
  eyebrow: string;
  heading: [string, string];
  note: string;
  carousel: string;
  slide: string;
  pagination: string;
}>;

type TrainersInteractiveProps = {
  imagesAvailable: Partial<Record<TrainerId, boolean>>;
  locale: AppLocale;
};

export function TrainersInteractive({ imagesAvailable, locale }: TrainersInteractiveProps) {
  const isArabic = locale === "ar";
  const labels = copy[locale];
  const [activeSlide, setActiveSlide] = useState(0);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic);

  const onScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget;
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>("[data-trainer-index]"));
    const viewportRect = viewport.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
    const leadingEdge = isArabic ? viewportRect.right - padding : viewportRect.left + padding;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const cardLeadingEdge = isArabic ? rect.right : rect.left;
      const candidateDistance = Math.abs(cardLeadingEdge - leadingEdge);
      if (candidateDistance < distance) {
        nearest = Number(card.dataset.trainerIndex);
        distance = candidateDistance;
      }
    }

    setActiveSlide(isMobile ? nearest : Math.min(2, nearest));
  }, [isArabic]);

  const goToSlide = (index: number) => {
    const viewport = viewportRef.current;
    const target = cardRefs.current[index];
    if (!viewport || !target) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    scrollToInlineStart(viewport, target, isArabic, behavior);
  };

  return (
    <section aria-labelledby="trainers-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"} id="trainers">
      <div className={styles.inner}>
        <header className={styles.header} data-home-motion="start">
          <p className={styles.eyebrow}>{labels.eyebrow}</p>
          <h2 className={styles.heading} id="trainers-title">
            <span>{labels.heading[0]}</span>
            <span>{labels.heading[1]}</span>
          </h2>
        </header>

        <div aria-label={labels.carousel} aria-roledescription="carousel" className={styles.carousel}>
          <div
            aria-label={labels.carousel}
            className={styles.viewport}
            data-dragging={isDragging}
            dir={isArabic ? "rtl" : "ltr"}
            onPointerDown={dragHandlers.onPointerDown}
            onPointerMove={dragHandlers.onPointerMove}
            onPointerUp={dragHandlers.onPointerUp}
            onPointerCancel={dragHandlers.onPointerCancel}
            onLostPointerCapture={dragHandlers.onLostPointerCapture}
            onScroll={onScroll}
            ref={viewportRef}
            role="group"
            tabIndex={0}
          >
            <div className={styles.track}>
              {trainers.map((trainer, index) => {
                const item = trainer[locale];
                return (
                  <article
                    aria-label={`${labels.slide} ${index + 1}: ${item.name}`}
                    className={styles.card}
                    data-home-motion="focus"
                    data-motion-order={index % 3}
                    data-trainer-index={index}
                    dir={isArabic ? "rtl" : "ltr"}
                    key={trainer.id}
                    ref={(node) => { cardRefs.current[index] = node; }}
                    tabIndex={-1}
                  >
                    {imagesAvailable[trainer.id] && (
                      <Image alt={item.alt} className={styles.photo} fill sizes="(max-width: 767px) 260px, 408px" src={trainer.image} />
                    )}
                    <span aria-hidden="true" className={styles.shade} />
                    <span className={styles.experience}>{item.experience}</span>
                    <div className={styles.cardCopy}>
                      <h3 className={styles.name}>{item.name}</h3>
                      <p className={styles.role}>{item.role}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div aria-label={labels.pagination} className={styles.dots} role="group">
            {trainers.map((trainer, index) => (
              <button
                aria-label={`${labels.pagination} ${index + 1}`}
                aria-pressed={activeSlide === index}
                className={styles.dot}
                data-active={activeSlide === index}
                key={trainer.id}
                onClick={() => goToSlide(index)}
                type="button"
              />
            ))}
          </div>
        </div>

        <p className={styles.note}>{labels.note}</p>
      </div>
    </section>
  );
}
