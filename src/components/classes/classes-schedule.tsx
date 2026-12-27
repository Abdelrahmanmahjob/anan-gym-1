import Image from "next/image";
import { Button } from "@/components/design-system/button";
import type { AppLocale } from "@/i18n/routing";
import { ScheduleFilters } from "./schedule-filters";
import styles from "./classes-page.module.css";

const sessions = [
  { id: "hiit", image: "/images/home/classes/hiit.webp", en: { title: "Morning HIIT", time: "06:00 AM", trainer: "Omar Haddad" }, ar: { title: "HIIT الصباح", time: "06:00 ص", trainer: "عمر حداد" } },
  { id: "strength", image: "/images/home/classes/strength.webp", en: { title: "Strength Basics", time: "07:30 AM", trainer: "Saad Al-Otaibi" }, ar: { title: "أساسيات القوة", time: "07:30 ص", trainer: "سعد العتيبي" } },
  { id: "boxing", image: "/images/home/classes/boxing.webp", en: { title: "Boxing", time: "06:00 PM", trainer: "Faisal Al-Harbi" }, ar: { title: "ملاكمة", time: "06:00 م", trainer: "فيصل الحربي" } },
  { id: "cycle", image: "/images/home/classes/cycle.webp", en: { title: "Cycle Night", time: "08:00 PM", trainer: "Saad Al-Otaibi" }, ar: { title: "دراجات المساء", time: "08:00 م", trainer: "سعد العتيبي" } },
];
const labels = {
  en: { eyebrow: "04 — SCHEDULE", title: ["TODAY &", "UPCOMING."], book: "Book class", tabs: "Class schedule filters", cards: "Upcoming classes" },
  ar: { eyebrow: "04 — الجدول", title: ["حصص اليوم", "والقادمة."], book: "احجز الحصة", tabs: "تصفية جدول الحصص", cards: "الحصص القادمة" },
} satisfies Record<AppLocale, object>;

export function ClassesSchedule({ locale }: { locale: AppLocale }) {
  const t = labels[locale];
  return (
    <section aria-labelledby="schedule-title" className={styles.schedule} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.scheduleInner}>
        <header className={styles.scheduleHeader}>
          <div className={styles.scheduleHeading}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h2 className={styles.scheduleTitle} id="schedule-title"><span>{t.title[0]}</span><span className={styles.accent}>{t.title[1]}</span></h2>
          </div>
          <ScheduleFilters label={t.tabs} locale={locale} />
        </header>
        <ul aria-label={t.cards} className={styles.sessionGrid}>
          {sessions.map((session) => {
            const item = session[locale];
            return <li className={styles.sessionCard} key={session.id}>
              <div className={styles.sessionPhoto}><Image alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 25vw" src={session.image} /></div>
              <div className={styles.sessionContent}>
                <p className={styles.sessionTime}><span aria-hidden="true">◷</span><bdi>{item.time}</bdi></p>
                <h3>{item.title}</h3>
                <p className={styles.trainer}>{locale === "ar" ? "المدرب: " : "Trainer: "}{item.trainer}</p>
                <Button className={styles.bookButton} direction={locale === "ar" ? "rtl" : "ltr"} label={t.book} showArrow variant="primary" />
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>
  );
}
