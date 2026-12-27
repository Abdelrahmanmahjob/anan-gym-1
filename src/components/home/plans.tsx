"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type UIEvent } from "react";
import { Button } from "@/components/design-system/button";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import type { AppLocale } from "@/i18n/routing";
import { plans, planPerks, yearlyDiscount, type PlanId } from "./plans-data";
import styles from "./plans.module.css";

const copy = {
  en: {
    eyebrow: "05 — PLANS",
    heading: ["PICK YOUR", "PLAN."],
    monthly: "Monthly",
    yearly: "Yearly",
    discount: "−15%",
    monthUnit: "/ month",
    yearUnit: "/ year",
    popular: "MOST POPULAR",
    carousel: "Membership plans",
    pagination: "Choose plan slide",
    currencyIconAlt: "",
  },
  ar: {
    eyebrow: "05 — الباقات",
    heading: ["اختر", "باقتك."],
    monthly: "شهري",
    yearly: "سنوي",
    discount: "خصم 15%",
    monthUnit: "/ شهريًا",
    yearUnit: "/ سنويًا",
    popular: "الأكثر طلبًا",
    carousel: "باقات الاشتراك",
    pagination: "اختيار شريحة الباقات",
    currencyIconAlt: "",
  },
} satisfies Record<AppLocale, {
  eyebrow: string;
  heading: [string, string];
  monthly: string;
  yearly: string;
  discount: string;
  monthUnit: string;
  yearUnit: string;
  popular: string;
  carousel: string;
  pagination: string;
  currencyIconAlt: string;
}>;

type Billing = "monthly" | "yearly";

const desktopSlides = ["basic", "pro"] as const;
const mobileSlides = ["pro", "basic", "elite", "student"] as const;

export function Plans({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const labels = copy[locale];
  const [billing, setBilling] = useState<Billing>("monthly");
  const [activeSlide, setActiveSlide] = useState(0);
  const cardRefs = useRef<Partial<Record<PlanId, HTMLElement | null>>>({});
  const viewportRef = useRef<HTMLDivElement>(null);
  const { dragHandlers, isDragging } = useHorizontalDrag(isArabic);
  const onScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget;
    const viewportRect = viewport.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
    const leadingEdge = isArabic ? viewportRect.right - padding : viewportRect.left + padding;
    if (window.matchMedia("(max-width: 767px)").matches) {
      let nearest = 0;
      let distance = Number.POSITIVE_INFINITY;
      for (const planId of mobileSlides) {
        const card = cardRefs.current[planId];
        if (!card) continue;
        const rect = card.getBoundingClientRect();
        const cardLeadingEdge = isArabic ? rect.right : rect.left;
        const candidateDistance = Math.abs(cardLeadingEdge - leadingEdge);
        if (candidateDistance < distance) {
          nearest = mobileSlides.indexOf(planId);
          distance = candidateDistance;
        }
      }
      setActiveSlide(nearest);
      return;
    }

    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    for (const [index, planId] of desktopSlides.entries()) {
      const card = cardRefs.current[planId];
      if (!card) continue;
      const rect = card.getBoundingClientRect();
      const cardLeadingEdge = isArabic ? rect.right : rect.left;
      const candidateDistance = Math.abs(cardLeadingEdge - leadingEdge);
      if (candidateDistance < distance) {
        nearest = index;
        distance = candidateDistance;
      }
    }
    setActiveSlide(nearest);
  }, [isArabic]);

  const goToSlide = (index: number) => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const targetId = isMobile ? mobileSlides[index] : desktopSlides[index];
    const viewport = viewportRef.current;
    const target = cardRefs.current[targetId];
    if (!viewport || !target) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    scrollToInlineStart(viewport, target, isArabic, behavior);
  };

  return (
    <section aria-labelledby="plans-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"} id="plans">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headingBlock} data-home-motion="start">
            <p className={styles.eyebrow}>{labels.eyebrow}</p>
            <h2 className={styles.heading} id="plans-title">
              <span>{labels.heading[0]}</span>
              <span>{labels.heading[1]}</span>
            </h2>
          </div>
          <div aria-label={labels.carousel} className={styles.billingToggle} role="group">
            <button
              aria-pressed={billing === "monthly"}
              className={styles.billingOption}
              data-active={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              type="button"
            >
              {labels.monthly}
            </button>
            <button
              aria-pressed={billing === "yearly"}
              className={styles.billingOption}
              data-active={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              type="button"
            >
              {labels.yearly}
              <span className={styles.discount}>{labels.discount}</span>
            </button>
          </div>
        </header>

        <div aria-roledescription="carousel" className={styles.carousel}>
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
              {plans.map((plan) => {
                const item = plan[locale];
                const amount = billing === "yearly"
                  ? (plan.price * 12 * (1 - yearlyDiscount)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                  : String(plan.price);
                const unit = billing === "yearly" ? labels.yearUnit : labels.monthUnit;

                return (
                  <article
                    aria-label={item.name}
                    className={styles.planCard}
                    data-home-motion="rise"
                    data-motion-order={plans.indexOf(plan) % 3}
                    data-billing={billing}
                    data-featured={Boolean(plan.featured)}
                    data-plan-id={plan.id}
                    key={plan.id}
                    dir={isArabic ? "rtl" : "ltr"}
                    ref={(node) => { cardRefs.current[plan.id] = node; }}
                  >
                    <div className={styles.planHead}>
                      <h3 className={styles.planName}>{item.name}</h3>
                      {plan.featured && <span className={styles.popular}>{labels.popular}</span>}
                    </div>
                    <p className={styles.description}>{item.description}</p>
                    <div aria-label={`${amount} ${unit}`} className={styles.price} data-billing={billing}>
                      <Image alt={labels.currencyIconAlt} aria-hidden="true" className={styles.currency} height={48} src="/icons/saudi-riyal.svg" width={48} />
                      <span className={styles.amount}>{amount}</span>
                      <span className={styles.unit}>{unit}</span>
                    </div>
                    <div aria-hidden="true" className={styles.divider} />
                    <ul className={styles.features}>
                      {item.features.map((feature) => (
                        <li className={styles.feature} key={feature}>
                          <span aria-hidden="true" className={styles.check}>✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className={styles.planButton} direction={isArabic ? "rtl" : "ltr"} label={item.button} showArrow variant={plan.featured ? "inverse" : "outline"} />
                  </article>
                );
              })}
            </div>
          </div>

          <div aria-label={labels.pagination} className={styles.dots} role="group">
            <div className={styles.desktopDots}>
              {desktopSlides.map((planId, index) => (
                <button
                  aria-label={`${labels.pagination} ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  className={styles.dot}
                  data-active={activeSlide === index}
                  key={planId}
                  onClick={() => goToSlide(index)}
                  type="button"
                />
              ))}
            </div>
            <div className={styles.mobileDots}>
              {mobileSlides.map((planId, index) => (
                <button
                  aria-label={`${labels.pagination}: ${plans.find((plan) => plan.id === planId)?.[locale].name}`}
                  aria-pressed={activeSlide === index}
                  className={styles.dot}
                  data-active={activeSlide === index}
                  key={planId}
                  onClick={() => goToSlide(index)}
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>

        <ul aria-label={labels.carousel} className={styles.perks} data-home-motion="fade">
          {planPerks[locale].map((perk) => <li key={perk}>{perk}</li>)}
        </ul>
      </div>
    </section>
  );
}
