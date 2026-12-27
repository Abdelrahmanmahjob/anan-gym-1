"use client";

import type { ReactNode } from "react";
import type { AppLocale } from "@/i18n/routing";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import styles from "./core-values.module.css";

export function ValuesRail({ locale, children }: { locale: AppLocale; children: ReactNode }) {
  const { dragHandlers, isDragging } = useHorizontalDrag(locale === "ar");
  return (
    <div className={styles.viewport} data-dragging={isDragging} {...dragHandlers}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const viewport = event.currentTarget;
        if (viewport.scrollWidth <= viewport.clientWidth) return;
        const cards = Array.from(viewport.querySelectorAll<HTMLElement>("li"));
        const bounds = viewport.getBoundingClientRect();
        const distance = (card: HTMLElement) => {
          const rect = card.getBoundingClientRect();
          return Math.abs(locale === "ar" ? bounds.right - rect.right : rect.left - bounds.left);
        };
        const current = cards.reduce((best, card, index) => distance(card) < distance(cards[best]) ? index : best, 0);
        const forward = locale === "ar" ? event.key === "ArrowLeft" : event.key === "ArrowRight";
        const target = cards[Math.max(0, Math.min(cards.length - 1, current + (forward ? 1 : -1)))];
        if (target) {
          event.preventDefault();
          scrollToInlineStart(viewport, target, locale === "ar",
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
        }
      }}
      role="region" aria-label={locale === "ar" ? "القيم الأساسية" : "Core values"}
      tabIndex={0}>
      <ul className={styles.cards}>{children}</ul>
    </div>
  );
}
