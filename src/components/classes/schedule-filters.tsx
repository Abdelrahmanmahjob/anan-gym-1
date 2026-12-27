"use client";

import { useState } from "react";
import type { AppLocale } from "@/i18n/routing";
import styles from "./classes-page.module.css";

const days = [
  { en: "All", ar: "الكل" }, { en: "Today", ar: "اليوم" }, { en: "Tomorrow", ar: "غدًا" }, { en: "This week", ar: "هذا الأسبوع" },
] as const;

export function ScheduleFilters({ locale, label }: { locale: AppLocale; label: string }) {
  const [selected, setSelected] = useState(0);
  return <div aria-label={label} className={styles.filters} role="group">
    {days.map((day, i) => <button aria-pressed={selected === i} className={selected === i ? styles.filterActive : styles.filter} key={day.en} onClick={() => setSelected(i)} type="button">{day[locale]}</button>)}
  </div>;
}
