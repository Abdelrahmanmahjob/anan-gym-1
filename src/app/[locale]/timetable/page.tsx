import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { TimetableHero } from "@/components/timetable/timetable-hero";
import { TimetableSchedule } from "@/components/timetable/timetable-schedule";
import { addDays, riyadhToday, weekday } from "@/components/timetable/timetable-data";
import { routing, type AppLocale } from "@/i18n/routing";

async function TimetableContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  await connection();
  const today = riyadhToday();
  const weekStart = addDays(today, -weekday(today));
  return <main id="main-content"><TimetableHero locale={locale as AppLocale} weekStart={weekStart} /><TimetableSchedule locale={locale as AppLocale} today={today} /></main>;
}

export default function TimetablePage({ params }: { params: Promise<{ locale: string }> }) {
  return <Suspense><TimetableContent params={params} /></Suspense>;
}
