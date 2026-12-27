"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type UIEvent } from "react";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { trainers } from "@/components/home/trainers-data";
import type { AppLocale } from "@/i18n/routing";
import styles from "./trainers-team.module.css";

const copy = {
  en: { carousel: "Trainers", choose: "Choose trainer", slide: "Trainer" },
  ar: { carousel: "المدربون", choose: "اختيار المدرب", slide: "المدرب" },
} satisfies Record<AppLocale, { carousel: string; choose: string; slide: string }>;

export function TrainersCarousel({ locale }: { locale: AppLocale }) {
  const rtl = locale === "ar";
  const t = copy[locale];
  const viewportRef = useRef<HTMLDivElement>(null);
  const cards = useRef<Array<HTMLElement | null>>([]);
  const [active, setActive] = useState(0);
  const { dragHandlers, isDragging } = useHorizontalDrag(rtl);

  const updateActive = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget.getBoundingClientRect();
    let nearest = 0;
    let distance = Infinity;
    cards.current.forEach((card, index) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const delta = Math.abs(rtl ? viewport.right - rect.right : rect.left - viewport.left);
      if (delta < distance) { distance = delta; nearest = index; }
    });
    setActive(nearest);
  }, [rtl]);

  function goTo(index: number) {
    const viewport = viewportRef.current;
    const card = cards.current[index];
    if (!viewport || !card) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    scrollToInlineStart(viewport, card, rtl, behavior);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const forward = rtl ? event.key === "ArrowLeft" : event.key === "ArrowRight";
    goTo(Math.max(0, Math.min(trainers.length - 1, active + (forward ? 1 : -1))));
  }

  return (
    <div aria-label={t.carousel} aria-roledescription="carousel" className={styles.carousel} role="group">
      <div
        aria-label={t.carousel}
        className={styles.viewport}
        data-dragging={isDragging}
        dir={rtl ? "rtl" : "ltr"}
        onKeyDown={onKeyDown}
        onScroll={updateActive}
        ref={viewportRef}
        role="group"
        tabIndex={0}
        {...dragHandlers}
      >
        <div className={styles.track}>
          {trainers.map((trainer, index) => {
            const item = trainer[locale];
            return <article aria-label={`${t.slide} ${index + 1}: ${item.name}`} className={styles.card} key={trainer.id} ref={(node) => { cards.current[index] = node; }}>
              <Image alt={item.alt} className={styles.photo} fill sizes="(max-width: 767px) 260px, 408px" src={trainer.image} />
              <span aria-hidden="true" className={styles.shade} />
              <span className={styles.badge}>{item.experience}</span>
              <div className={styles.cardCopy}><h3>{item.name}</h3><p>{item.role}</p></div>
            </article>;
          })}
        </div>
      </div>
      <div aria-label={t.choose} className={styles.dots} role="group">
        {trainers.map((trainer, index) => <button aria-label={`${t.choose}: ${trainer[locale].name}`} aria-pressed={active === index} className={styles.dot} key={trainer.id} onClick={() => goTo(index)} type="button" />)}
      </div>
    </div>
  );
}
