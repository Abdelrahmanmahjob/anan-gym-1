"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./section-reveal.module.css";

export function SectionReveal({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        if (!reduced.matches) {
          target.style.setProperty("--reveal-delay", (target.dataset.reveal || "0") + "ms");
          target.dataset.revealed = "true";
        }
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });
    element.querySelectorAll("[data-reveal]").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return <div className={className + " " + styles.root} ref={root}>{children}</div>;
}
