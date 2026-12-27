"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { classCards } from "@/components/home/classes-data";
import { trainers } from "@/components/home/trainers-data";
import { scrollToInlineStart, useHorizontalDrag } from "@/hooks/use-horizontal-drag";
import type { AppLocale } from "@/i18n/routing";
import { addDays, dayDate, dayNames, getSession, times, weekday, weekRange } from "./timetable-data";
import styles from "./timetable-schedule.module.css";

const copy = {
  en: { thisWeek: "THIS WEEK", week: "WEEK OF", previous: "Previous week", next: "Next week", time: "TIME", today: "TODAY", days: "Choose a day", emptyWeek: "No classes are scheduled this week.", emptyDay: "No classes are scheduled for this day.", emptySlot: "No class at this time", with: "with", note: "Sample schedule · Riyadh time" },
  ar: { thisWeek: "هذا الأسبوع", week: "أسبوع", previous: "الأسبوع السابق", next: "الأسبوع التالي", time: "الوقت", today: "اليوم", days: "اختيار اليوم", emptyWeek: "لا توجد حصص مجدولة هذا الأسبوع.", emptyDay: "لا توجد حصص مجدولة لهذا اليوم.", emptySlot: "لا توجد حصة في هذا الوقت", with: "مع", note: "جدول توضيحي · بتوقيت الرياض" },
} satisfies Record<AppLocale, Record<string, string>>;

export function TimetableSchedule({ locale, today }: { locale: AppLocale; today: string }) {
  const rtl = locale === "ar";
  const t = copy[locale];
  const [offset, setOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(() => weekday(today));
  const rail = useRef<HTMLDivElement>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const { dragHandlers, isDragging } = useHorizontalDrag(rtl, { allowButtonDrag: true });
  const start = addDays(today, -weekday(today) + offset * 7);
  const dates = dayNames[locale].map((_, index) => addDays(start, index));
  const hasSessions = dates.some((_, day) => times.some((_, slot) => getSession(day, slot, start)));

  useEffect(() => {
    const viewport = rail.current;
    const button = buttons.current[selectedDay];
    if (viewport && button && viewport.scrollWidth > viewport.clientWidth) scrollToInlineStart(viewport, button, rtl);
  }, [rtl, selectedDay]);

  function sessionContent(day: number, slot: number) {
    const session = getSession(day, slot, start);
    if (!session) return null;
    const className = classCards.find((item) => item.id === session.classId)![locale].title;
    const trainer = trainers.find((item) => item.id === session.trainerId)![locale].name;
    return <><strong>{className}</strong><span>{t.with} {trainer}</span></>;
  }

  const selectedSessions = times.map((time, slot) => ({ time, content: sessionContent(selectedDay, slot) })).filter((item) => item.content);

  return <section aria-label={rtl ? "جدول الحصص الأسبوعي" : "Weekly class timetable"} className={styles.section} dir={rtl ? "rtl" : "ltr"}>
    <div className={styles.inner}>
      <div className={styles.weekNav}>
        <button aria-label={t.previous} className={styles.arrow} onClick={() => setOffset((value) => value - 1)} type="button">{rtl ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}</button>
        <div aria-live="polite" className={styles.range}><span>{offset === 0 ? t.thisWeek : t.week}</span><strong>{weekRange(start, locale)}</strong></div>
        <button aria-label={t.next} className={styles.arrow} onClick={() => setOffset((value) => value + 1)} type="button">{rtl ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}</button>
      </div>

      {!hasSessions ? <Empty message={t.emptyWeek} /> : <>
        <div className={styles.desktop}>
          <table className={styles.table}>
            <caption className={styles.srOnly}>{rtl ? "جدول الحصص الأسبوعي" : "Weekly class timetable"}</caption>
            <thead><tr>
              <th className={styles.timeHead} scope="col">{t.time}</th>
              {dates.map((date, day) => <th className={date === today ? styles.today : undefined} key={date} scope="col"><span>{date === today ? t.today : dayNames[locale][day]}</span><strong>{dayDate(date, locale)}</strong></th>)}
            </tr></thead>
            <tbody>{times.map((time, slot) => <tr key={time}>
              <th className={styles.timeCell} scope="row"><bdi>{time}</bdi></th>
              {dates.map((date, day) => <td key={date}><div className={styles.cell}>{sessionContent(day, slot) ?? <span className={styles.dash}><span className={styles.srOnly}>{t.emptySlot}</span><span aria-hidden="true">—</span></span>}</div></td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <div className={styles.compact}>
          <div aria-label={t.days} className={styles.rail} data-dragging={isDragging} dir={rtl ? "rtl" : "ltr"} ref={rail} role="group" {...dragHandlers}>
            {dates.map((date, day) => <button aria-pressed={selectedDay === day} className={styles.chip} key={date} onClick={() => setSelectedDay(day)} ref={(node) => { buttons.current[day] = node; }} type="button">
              <span>{date === today ? t.today : dayNames[locale][day]}</span><strong>{Number(date.slice(-2))}</strong>
            </button>)}
          </div>
          {selectedSessions.length ? <ul className={styles.sessionList}>
            {selectedSessions.map(({ time, content }) => <li className={styles.session} key={time}><bdi className={styles.sessionTime}>{time}</bdi><div className={styles.sessionCopy}>{content}</div></li>)}
          </ul> : <Empty message={t.emptyDay} />}
        </div>
      </>}
      <p className={styles.note}>{t.note}</p>
    </div>
  </section>;
}

function Empty({ message }: { message: string }) {
  return <div className={styles.empty} role="status"><span aria-hidden="true" className={styles.clock}>
    <Image alt="" className={styles.desktopClock} height={30} src="/icons/timetable/clock-desktop.svg" width={30} />
    <Image alt="" className={styles.mobileClock} height={26} src="/icons/timetable/clock-mobile.svg" width={26} />
  </span><p>{message}</p></div>;
}
