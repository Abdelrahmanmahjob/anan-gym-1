"use client";

import { useEffect, useState } from "react";
import type { AppLocale } from "@/i18n/routing";
import type { LegalPage } from "./legal-hero";
import styles from "./legal-content.module.css";

export function LegalNavigation({ locale, page, headings }: {
  locale: AppLocale;
  page: LegalPage;
  headings: readonly string[];
}) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = Math.min(180, window.innerHeight * 0.3);
      let current = 0;
      headings.forEach((_, index) => {
        const heading = document.getElementById(`${page}-section-${index + 1}`);
        if (heading && heading.getBoundingClientRect().top <= threshold) current = index;
      });
      setActive(current);
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headings, page]);

  const ar = locale === "ar";
  return (
    <nav className={styles.navigation} aria-label={ar ? "في هذه الصفحة" : "On this page"}>
      <p className={styles.navTitle}>{ar ? "في هذه الصفحة" : "ON THIS PAGE"}</p>
      <ol className={styles.navList}>
        {headings.map((heading, index) => (
          <li key={heading}>
            <a
              href={`#${page}-section-${index + 1}`}
              aria-current={active === index ? "location" : undefined}
              onClick={() => setActive(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{heading}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className={styles.updated}>{ar ? "آخر تحديث · 2026" : "Last updated · 2026"}</p>
    </nav>
  );
}
