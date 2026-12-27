"use client";

import { useCallback, useRef, useState, type UIEvent } from "react";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/design-system/button";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import styles from "./meet-the-expert.module.css";

type Coach = {
  id: string;
  image: string;
  en: { name: string; role: string; experience: string; alt: string };
  ar: { name: string; role: string; experience: string; alt: string };
};

const copy = {
  en: {
    eyebrow: "05 — COACHES", title: ["MEET THE", "EXPERT."],
    description: "Each coach brings distinct expertise so every session feels complete and well-rounded.",
    more: "See more", carousel: "Expert coaches", pagination: "Choose coach",
    slide: "Coach",
  },
  ar: {
    eyebrow: "05 — المدربون", title: ["تعرّف على", "الخبير."],
    description: "لكل مدرب خبرة مختلفة حتى تكتمل كل حصة.",
    more: "عرض المزيد", carousel: "المدربون الخبراء", pagination: "اختر المدرب",
    slide: "المدرب",
  },
} satisfies Record<AppLocale, {
  eyebrow: string; title: [string, string]; description: string; more: string;
  carousel: string; pagination: string; slide: string;
}>;

export function MeetTheExpertInteractive({
  coaches,
  imagesAvailable,
  locale,
}: {
  coaches: Coach[];
  imagesAvailable: Record<string, boolean>;
  locale: AppLocale;
}) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic);

  const onScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget;
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>("[data-coach-index]"));
    const bounds = viewport.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
    const leading = isArabic ? bounds.right - padding : bounds.left + padding;
    let nearest = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const index = Number(card.dataset.coachIndex);
      const distance = Math.abs((isArabic ? rect.right : rect.left) - leading);
      if (distance < minDistance) {
        nearest = index;
        minDistance = distance;
      }
    }
    setActiveSlide(window.matchMedia("(max-width: 767px)").matches ? nearest : Math.min(2, nearest));
  }, [isArabic]);

  const goToSlide = (index: number) => {
    const viewport = viewportRef.current;
    const card = cardRefs.current[index];
    if (!viewport || !card) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    scrollToInlineStart(viewport, card, isArabic, behavior);
  };

  return (
    <section aria-labelledby="meet-expert-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <header className={styles.header} data-reveal="0">
          <div className={styles.headingBlock}>
            <p className={styles.eyebrow}>{text.eyebrow}</p>
            <h2 className={styles.title} id="meet-expert-title"><span>{text.title[0]}</span><span>{text.title[1]}</span></h2>
          </div>
          <div className={styles.intro}>
            <p>{text.description}</p>
            <Button className={styles.moreButton} direction={isArabic ? "rtl" : "ltr"} label={text.more} showArrow variant="outline" />
          </div>
        </header>
        <div className={styles.carousel} data-reveal="120">
          <div
            aria-label={text.carousel}
            aria-roledescription="carousel"
            className={styles.viewport}
            data-dragging={isDragging}
            dir={isArabic ? "rtl" : "ltr"}
            onPointerDown={dragHandlers.onPointerDown}
            onPointerMove={dragHandlers.onPointerMove}
            onPointerUp={dragHandlers.onPointerUp}
            onPointerCancel={dragHandlers.onPointerCancel}
            onLostPointerCapture={dragHandlers.onLostPointerCapture}
            onScroll={onScroll}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              const viewport = event.currentTarget;
              const cards = Array.from(viewport.querySelectorAll<HTMLElement>("[data-coach-index]"));
              if (cards.length < 2) return;
              const next = isArabic ? event.key === "ArrowLeft" : event.key === "ArrowRight";
              const index = Math.max(0, Math.min(cards.length - 1, activeSlide + (next ? 1 : -1)));
              const target = cards[index];
              if (!target) return;
              event.preventDefault();
              scrollToInlineStart(
                viewport,
                target,
                isArabic,
                window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              );
            }}
            ref={viewportRef}
            role="region"
            tabIndex={0}
          >
            <div className={styles.track} dir={isArabic ? "rtl" : "ltr"}>
              {coaches.map((coach, index) => {
                const data = coach[locale];
                return (
                  <article className={styles.card} data-coach-index={index} dir={isArabic ? "rtl" : "ltr"} key={coach.id} ref={(node) => { cardRefs.current[index] = node; }}>
                    {imagesAvailable[coach.id] && <Image alt={data.alt} className={styles.photo} fill sizes="(max-width: 767px) 260px, 408px" src={coach.image} />}
                    <span aria-hidden="true" className={styles.shade} />
                    <span className={styles.experience}>{data.experience}</span>
                    <div className={styles.cardCopy}>
                      <h3 className={styles.name}>{data.name}</h3>
                      <p className={styles.role}>{isArabic && coach.id === "omar" ? <><bdi dir="ltr">HIIT</bdi> وتمارين وظيفية</> : data.role}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <div aria-label={text.pagination} className={styles.dots} role="group">
            {coaches.map((coach, index) => (
              <button
                aria-label={text.pagination + " " + (index + 1) + ": " + coach[locale].name}
                aria-pressed={activeSlide === index}
                className={styles.dot}
                data-active={activeSlide === index}
                key={coach.id}
                onClick={() => goToSlide(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
