"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { services, pathsCopy } from "./services-paths-data";
import styles from "./services-paths.module.css";

export function ServicesPathsRail({ locale, available }: { locale: AppLocale; available: Record<string, boolean> }) {
  const isArabic = locale === "ar";
  const copy = pathsCopy[locale];
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic, { allowLinkDrag: true });

  return (
    <div aria-label={copy.label} className={styles.viewport} data-dragging={isDragging} dir={isArabic ? "rtl" : "ltr"} role="region" tabIndex={0} {...dragHandlers}>
      <ol className={styles.grid}>
        {services.map((item, index) => (
          <li className={styles.slot} data-index={index} key={item.id}>
            <Link aria-label={`${copy.cta}: ${item.title[locale]}`} className={styles.card} data-drag-link dir={isArabic ? "rtl" : "ltr"} href={`/services/${item.id}`}>
              {available[item.id] && <Image alt={item.alt[locale]} className={styles.image} fill sizes="(max-width: 767px) 276px, (max-width: 1279px) 25vw, 305px" src={item.image} />}
              <span aria-hidden="true" className={styles.shade} />
              <span aria-hidden="true" className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.copy}>
                <h3 className={styles.cardTitle} dir={isArabic ? "rtl" : "ltr"}>{item.title[locale]}</h3>
                <p className={styles.description} dir={isArabic ? "rtl" : "ltr"}>{item.description[locale]}</p>
                <p className={styles.cta}><span>{copy.cta}</span><span aria-hidden="true">{isArabic ? "←" : "→"}</span></p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
