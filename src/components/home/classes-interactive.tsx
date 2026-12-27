"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type UIEvent } from "react";
import { Button } from "@/components/design-system/button";
import type { AppLocale } from "@/i18n/routing";
import { classCards, classSchedule, weekdays, type ClassId, type Weekday } from "./classes-data";
import styles from "./classes.module.css";

type ClassesInteractiveProps = {
  imagesAvailable: Partial<Record<ClassId, boolean>>;
  locale: AppLocale;
};

type LocaleCopy = {
  eyebrow: string;
  heading: [string, string];
  description: string;
  week: string;
  book: string;
  freeTrial: string;
  waitlist: string;
  noSchedule: string;
  carouselLabel: string;
  scheduleLabel: string;
  selectClass: string;
};

const copy = {
  en: {
    eyebrow: "03 — CLASSES",
    heading: ["CLASSES THAT", "MOVE YOU."],
    description: "Forty-plus classes a week, from first-timer to competitor. Your first class is free.",
    week: "THIS WEEK",
    book: "Book",
    freeTrial: "Book free trial",
    waitlist: "Join waitlist",
    noSchedule: "No class details are listed for this day.",
    carouselLabel: "Featured classes",
    scheduleLabel: "Weekly class schedule",
    selectClass: "Select class",
  },
  ar: {
    eyebrow: "03 — الكلاسات",
    heading: ["كلاسات", "تحرّكك."],
    description: "أكثر من 40 كلاس أسبوعيًا، من المبتدئ إلى المحترف. أول كلاس مجانًا.",
    week: "هذا الأسبوع",
    book: "احجز",
    freeTrial: "احجز تجربة مجانية",
    waitlist: "قائمة الانتظار",
    noSchedule: "لا توجد تفاصيل للحصص في هذا اليوم.",
    carouselLabel: "كلاسات مميزة",
    scheduleLabel: "جدول الكلاسات الأسبوعي",
    selectClass: "اختيار الكلاس",
  },
} satisfies Record<AppLocale, LocaleCopy>;

export function ClassesInteractive({ imagesAvailable, locale }: ClassesInteractiveProps) {
  const isArabic = locale === "ar";
  const labels = copy[locale];
  const [activeDesktopCard, setActiveDesktopCard] = useState(1);
  const [activeMobileCard, setActiveMobileCard] = useState(0);
  const [activeDay, setActiveDay] = useState<Weekday>("sun");
  const mobileCardsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const scheduleRows = classSchedule[activeDay as keyof typeof classSchedule] ?? [];

  const scrollToCard = useCallback((index: number) => {
    setActiveMobileCard(index);
    const card = mobileCardsRef.current[index];
    if (!card) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    card.scrollIntoView({ behavior, block: "nearest", inline: "start" });
  }, []);

  const updateActiveMobileCard = useCallback((event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget.getBoundingClientRect();
    const viewportCenter = viewport.left + viewport.width / 2;
    const cards = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-slide-index]"),
    );
    let nearestIndex = activeMobileCard;
    let nearestDistance = Number.POSITIVE_INFINITY;

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter);
      const index = Number(card.dataset.slideIndex);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    }

    if (nearestIndex !== activeMobileCard) setActiveMobileCard(nearestIndex);
  }, [activeMobileCard]);

  return (
    <section
      aria-labelledby="classes-title"
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      id="classes"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headingBlock} data-home-motion="start">
            <p className={styles.eyebrow}>{labels.eyebrow}</p>
            <h2 className={styles.heading} id="classes-title">
              <span>{labels.heading[0]}</span>
              <span className={styles.headingAccent}>{labels.heading[1]}</span>
            </h2>
          </div>
          <p className={styles.description} data-home-motion="end">{labels.description}</p>
        </header>

        <div aria-label={labels.carouselLabel} className={styles.desktopDeck} role="group">
          {classCards.map((classCard, index) => {
            const cardCopy = classCard[locale];
            const isActive = activeDesktopCard === index;

            return (
              <article
                aria-current={isActive ? "true" : undefined}
                className={styles.desktopCard}
                data-home-motion="focus"
                data-motion-order={index}
                data-active={isActive}
                key={classCard.id}
                onFocusCapture={() => setActiveDesktopCard(index)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveDesktopCard(index);
                }}
              >
                {imagesAvailable[classCard.id] && (
                  <Image
                    alt=""
                    className={styles.cardImage}
                    fill
                    sizes="(max-width: 1099px) 30vw, 602px"
                    src={classCard.image}
                  />
                )}
                <span aria-hidden="true" className={styles.cardShade} />
                <button
                  aria-label={labels.selectClass + ": " + cardCopy.title}
                  aria-pressed={isActive}
                  className={styles.cardSelect}
                  onClick={() => setActiveDesktopCard(index)}
                  type="button"
                />
                <span aria-hidden="true" className={styles.cardNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div aria-hidden={!isActive} className={styles.inactiveInfo}>
                  <span className={styles.verticalTitle}>{cardCopy.title}</span>
                  <span className={styles.verticalDetail}>{cardCopy.detail}</span>
                </div>
                <div aria-hidden={!isActive} className={styles.activeInfo}>
                  <span className={styles.activeDetail}>{cardCopy.detail}</span>
                  <span className={styles.activeTitle}>{cardCopy.title}</span>
                </div>
                {isActive && (
                  <Button
                    className={styles.cardCta}
                    direction={isArabic ? "rtl" : "ltr"}
                    label={labels.freeTrial}
                    showArrow
                    variant="primary"
                  />
                )}
              </article>
            );
          })}
        </div>

        <div className={styles.mobileCarousel}>
          <div
            aria-label={labels.carouselLabel}
            className={styles.mobileTrack}
            onScroll={updateActiveMobileCard}
            role="group"
          >
            {classCards.map((classCard, index) => {
              const cardCopy = classCard[locale];
              const isActive = activeMobileCard === index;

              return (
                <button
                  aria-label={cardCopy.accessibleName}
                  aria-pressed={isActive}
                  className={styles.mobileCard}
                  data-home-motion="focus"
                  data-motion-order={index % 3}
                  data-slide-index={index}
                  key={classCard.id}
                  onClick={() => setActiveMobileCard(index)}
                  ref={(node) => {
                    mobileCardsRef.current[index] = node;
                  }}
                  type="button"
                >
                  {imagesAvailable[classCard.id] && (
                    <Image
                      alt=""
                      className={styles.cardImage}
                      fill
                      sizes="250px"
                      src={classCard.image}
                    />
                  )}
                  <span aria-hidden="true" className={styles.cardShade} />
                  <span aria-hidden="true" className={styles.mobileDetail}>{cardCopy.detail}</span>
                  <span aria-hidden="true" className={styles.mobileTitle}>{cardCopy.title}</span>
                </button>
              );
            })}
          </div>
          <div aria-label={labels.carouselLabel} className={styles.dots} role="group">
            {classCards.map((classCard, index) => (
              <button
                aria-label={labels.selectClass + ": " + classCard[locale].title}
                aria-pressed={activeMobileCard === index}
                className={styles.dot}
                data-active={activeMobileCard === index}
                key={classCard.id}
                onClick={() => scrollToCard(index)}
                type="button"
              />
            ))}
          </div>
        </div>

        <div aria-labelledby="classes-week-title" className={styles.schedule}>
          <h3 className={styles.weekTitle} id="classes-week-title" data-home-motion="rise">{labels.week}</h3>
          <div className={styles.dayScroller}>
            <div aria-label={labels.week} className={styles.dayList} role="group">
              {weekdays.map((day) => (
                <button
                  aria-pressed={activeDay === day.id}
                  className={styles.dayButton}
                  data-active={activeDay === day.id}
                  key={day.id}
                  onClick={() => setActiveDay(day.id)}
                  type="button"
                >
                  <span className={styles.desktopDay}>{day[locale].date}</span>
                  <span className={styles.mobileDay}>{day[locale].short}</span>
                </button>
              ))}
            </div>
          </div>
          {scheduleRows.length > 0 ? (
            <ol aria-label={labels.scheduleLabel} className={styles.scheduleRows}>
              {scheduleRows.map((row) => {
                const rowCopy = row[locale];
                const isFull = row.status === "full";

                return (
                  <li className={styles.scheduleRow} data-status={row.status} key={row.time}>
                    <span className={styles.rowTime}>{row.time}</span>
                    <div className={styles.rowClass}>
                      <span className={styles.rowName}>{rowCopy.title}</span>
                      <span className={styles.rowCoach}>{rowCopy.mobileMeta}</span>
                    </div>
                    <span className={styles.rowCoachDesktop}>
                      {isArabic ? "مع " + rowCopy.coach : "with " + rowCopy.coach}
                    </span>
                    <span className={styles.rowAvailability}>{rowCopy.availability}</span>
                    <Button
                      className={styles.scheduleButton}
                      direction={isArabic ? "rtl" : "ltr"}
                      label={isFull ? labels.waitlist : labels.book}
                      showArrow={!isFull}
                      variant={isFull ? "outline" : "primary"}
                    />
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className={styles.emptySchedule}>{labels.noSchedule}</p>
          )}
        </div>
      </div>
    </section>
  );
}
