"use client";

import { useCallback, useEffect, useRef, type MouseEvent } from "react";

type BackToTopButtonProps = {
  className?: string;
  label: string;
};

// Figma prototype reaction: back-to-top uses SCROLL_TO with EASE_OUT 0.6s
// (research/shared-shell/navigation-footer-links.md §9.4 / §11.5).
const SCROLL_DURATION_MS = 600;
const INTERACTION_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

function easeOutCubic(progress: number) {
  return 1 - Math.pow(1 - progress, 3);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getScroller() {
  return document.scrollingElement ?? document.documentElement;
}

function focusPageTop() {
  const header = document.getElementById("top");
  const focusTarget =
    header?.querySelector<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])") ??
    header;
  focusTarget?.focus({ preventScroll: true });
}

export function BackToTopButton({ className, label }: BackToTopButtonProps) {
  const frameRef = useRef<number | null>(null);
  const detachRef = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    detachRef.current?.();
    detachRef.current = null;
  }, []);

  useEffect(() => stop, [stop]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Keep native anchor behavior for modified clicks / non-primary buttons.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    stop();

    const scroller = getScroller();
    const start = scroller.scrollTop;

    focusPageTop();

    if (start <= 0) return;

    if (prefersReducedMotion()) {
      scroller.scrollTop = 0;
      return;
    }

    const startedAt = performance.now();
    const cancelOnInteract = () => stop();
    INTERACTION_EVENTS.forEach((name) =>
      window.addEventListener(name, cancelOnInteract, { passive: true }),
    );
    detachRef.current = () =>
      INTERACTION_EVENTS.forEach((name) => window.removeEventListener(name, cancelOnInteract));

    const step = (now: number) => {
      const progress = Math.min(Math.max((now - startedAt) / SCROLL_DURATION_MS, 0), 1);
      scroller.scrollTop = Math.round(start * (1 - easeOutCubic(progress)));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
        return;
      }

      frameRef.current = null;
      stop();
    };

    frameRef.current = requestAnimationFrame(step);
  };

  return (
    <a aria-label={label} className={className} href="#top" onClick={handleClick}>
      ↑
    </a>
  );
}
