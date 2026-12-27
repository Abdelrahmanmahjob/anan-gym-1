"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/design-system/button";
import { useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import type { AppLocale } from "@/i18n/routing";
import styles from "./plans.module.css";

const copy = {
  en: {
    eyebrow: "07 — PLANS", title: ["PICK YOUR", "PLAN."], monthly: "MONTHLY",
    suffix: "/ month", recommended: "RECOMMENDED", buy: "Buy plan",
    carousel: "Membership plans", currency: "Saudi riyals",
    names: ["BASIC", "ADVANCE", "PRO"],
    features: [
      ["8 classes", "Gym Locker", "Group Classes", "Freeze Option", "Diet Plan"],
      ["10 classes", "Gym Locker", "Group Classes", "Freeze Option", "Diet Plan", "Shower"],
      ["12 classes", "Gym Locker", "Group Classes", "Freeze Option", "Diet Plan", "Private Classes", "Shower & SPA", "Jacuzzi"],
    ],
  },
  ar: {
    eyebrow: "07 — الخطط", title: ["اختر", "خطتك."], monthly: "شهري",
    suffix: "/شهريًا", recommended: "موصى بها", buy: "شراء الخطة",
    carousel: "خطط العضوية", currency: "ريال سعودي",
    names: ["الأساسية", "المتقدمة", "الاحترافية"],
    features: [
      ["8 حصص", "خزانة النادي", "حصص جماعية", "خيار التجميد", "خطة تغذية"],
      ["10 حصص", "خزانة النادي", "حصص جماعية", "خيار التجميد", "خطة تغذية", "دش"],
      ["12 حصة", "خزانة النادي", "حصص جماعية", "خيار التجميد", "خطة تغذية", "حصص خاصة", "دش وسبا", "جاكوزي"],
    ],
  },
} satisfies Record<AppLocale, {
  eyebrow: string; title: string[]; monthly: string; suffix: string;
  recommended: string; buy: string; carousel: string; currency: string;
  names: string[]; features: string[][];
}>;

const prices = [199, 399, 499];

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M0 3.75 L3.375 7.125 L10.5 0" transform="translate(3.8 5.6)" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MembershipPlans({ locale }: { locale: AppLocale }) {
  const ar = locale === "ar";
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  const { dragHandlers, isDragging } = useHorizontalDrag(ar);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} dir={ar ? "rtl" : "ltr"} aria-labelledby="membership-plans-title" data-entered={entered}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p>{t.eyebrow}</p>
          <h2 id="membership-plans-title"><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
        </header>
        <div className={styles.viewport} role="group" aria-label={t.carousel} tabIndex={0}
          dir={ar ? "rtl" : "ltr"} data-dragging={isDragging} {...dragHandlers}>
          {prices.map((price, index) => {
            const featured = index === 1;
            const currency = <Image src="/icons/saudi-riyal.svg" alt="" aria-hidden="true" width={21} height={21} className={styles.currency} />;
            const amount = <bdi dir="ltr" className={styles.amount}>{price}</bdi>;
            const suffix = <span className={styles.suffix} dir={ar ? "rtl" : "ltr"}>{t.suffix}</span>;
            return (
              <article className={styles.card} data-featured={featured} key={price}>
                <div className={styles.nameRow}>
                  <h3>{t.names[index]}</h3>
                  {featured && <span className={styles.badge}>{t.recommended}</span>}
                </div>
                <p className={styles.period}>{t.monthly}</p>
                <div className={styles.price} aria-label={`${price} ${t.currency} ${t.suffix}`}>
                  {ar ? <>{amount}{currency}{suffix}</> : <>{currency}{amount}{suffix}</>}
                </div>
                <div className={styles.divider} aria-hidden="true" />
                <ul className={styles.features}>
                  {t.features[index].map((feature) => <li key={feature}><Check /><span>{feature}</span></li>)}
                </ul>
                <Button className={styles.planButton} variant={featured ? "inverse" : "primary"}
                  direction={ar ? "rtl" : "ltr"} label={t.buy} aria-label={`${t.buy}: ${t.names[index]}`} aria-disabled="true" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
