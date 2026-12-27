"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import { services, type ServiceId } from "./services-paths-data";
import styles from "./service-details-more-services.module.css";

const copy = {
  en: { eyebrow: "05 — MORE", title: ["MORE", "SERVICES."], cta: "View service", label: "More services" },
  ar: { eyebrow: "05 — المزيد", title: ["المزيد من", "الخدمات."], cta: "عرض الخدمة", label: "خدمات أخرى" },
} satisfies Record<AppLocale, { eyebrow: string; title: [string, string]; cta: string; label: string }>;

export function ServiceDetailsMoreServices({ locale, current }: { locale: AppLocale; current: ServiceId }) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const items = services.filter((service) => service.id !== current);
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic, { allowLinkDrag: true });

  return (
    <section aria-labelledby="more-services-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{text.eyebrow}</p>
          <h2 className={styles.title} id="more-services-title"><span>{text.title[0]}</span><span>{text.title[1]}</span></h2>
        </header>
        <div aria-label={text.label} className={styles.viewport} data-dragging={isDragging} role="region" tabIndex={0} {...dragHandlers}>
          <div className={styles.grid}>
            {items.map((service, index) => (
              <Link aria-label={`${text.cta}: ${service.title[locale]}`} className={styles.card} data-drag-link href={`/services/${service.id}`} key={service.id}>
                <Image alt={service.alt[locale]} className={styles.image} fill sizes="(max-width: 767px) 276px, (max-width: 1439px) 33vw, 411px" src={service.heroImage} />
                <span aria-hidden="true" className={styles.shade} />
                <span aria-hidden="true" className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.cardCopy}>
                  <strong>{service.title[locale]}</strong>
                  <span>{service.description[locale]}</span>
                  <span className={styles.cta}>{text.cta}<span aria-hidden="true">{isArabic ? "←" : "→"}</span></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
