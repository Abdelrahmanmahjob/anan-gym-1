import type { ClassId } from "@/components/home/classes-data";
import type { TrainerId } from "@/components/home/trainers-data";
import type { AppLocale } from "@/i18n/routing";

export const dayNames = {
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
} satisfies Record<AppLocale, string[]>;

export const times = ["06:00", "09:00", "17:00", "19:00"] as const;
type Session = { classId: ClassId; trainerId: TrainerId };
const sessions: Record<ClassId, Session> = {
  boxing: { classId: "boxing", trainerId: "faisal" },
  hiit: { classId: "hiit", trainerId: "omar" },
  cycle: { classId: "cycle", trainerId: "saad" },
  strength: { classId: "strength", trainerId: "saad" },
};

// Sample sessions by Sunday-based weekday and time slot. Null means no class.
const weeklyClasses: Array<Array<ClassId | null>> = [
  ["hiit", "strength", "boxing", "cycle"],
  ["cycle", "boxing", "strength", null],
  ["strength", "hiit", "cycle", "boxing"],
  ["hiit", "cycle", "boxing", "strength"],
  ["boxing", "strength", "hiit", null],
  [null, "cycle", "strength", "boxing"],
  ["strength", "boxing", "cycle", "hiit"],
];

// Override a Sunday date with seven rows of slots, or null for a week off.
export const weekOverrides: Record<string, Array<Array<ClassId | null>> | null> = {};

export function getSession(day: number, slot: number, weekStart: string): Session | null {
  const override = weekOverrides[weekStart];
  if (override === null) return null;
  const classId = (override ?? weeklyClasses)[day]?.[slot];
  if (!classId) return null;
  if (override) return sessions[classId];
  // Alternate the sample teaching order each week while preserving free slots.
  const weekIndex = Math.floor(Date.parse(`${weekStart}T12:00:00Z`) / 604800000);
  const rotation: Record<ClassId, ClassId> = { boxing: "strength", strength: "hiit", hiit: "cycle", cycle: "boxing" };
  return sessions[Math.abs(weekIndex) % 2 ? rotation[classId] : classId];
}

export function riyadhToday() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function addDays(date: string, days: number) {
  const value = new Date(`${date}T12:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function weekday(date: string) { return new Date(`${date}T12:00:00Z`).getUTCDay(); }

export function weekRange(start: string, locale: AppLocale, short = false) {
  const end = addDays(start, 6);
  const a = new Date(`${start}T12:00:00Z`);
  const b = new Date(`${end}T12:00:00Z`);
  const month = (date: Date) => new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", { month: short ? "short" : "long", calendar: "gregory", timeZone: "UTC" }).format(date);
  const sameMonth = a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear();
  if (short && sameMonth) return locale === "ar"
    ? `${a.getUTCDate()} – ${b.getUTCDate()} ${month(b)}`
    : `${month(a)} ${a.getUTCDate()} – ${b.getUTCDate()}`;
  if (locale === "ar") return sameMonth
    ? `${a.getUTCDate()} – ${b.getUTCDate()} ${month(b)} ${b.getUTCFullYear()}`
    : `${a.getUTCDate()} ${month(a)} ${a.getUTCFullYear()} – ${b.getUTCDate()} ${month(b)} ${b.getUTCFullYear()}`;
  return sameMonth ? `${month(a)} ${a.getUTCDate()} – ${b.getUTCDate()}, ${b.getUTCFullYear()}`
    : `${month(a)} ${a.getUTCDate()}, ${a.getUTCFullYear()} – ${month(b)} ${b.getUTCDate()}, ${b.getUTCFullYear()}`;
}

export function dayDate(date: string, locale: AppLocale) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA" : "en-US", { day: "numeric", month: "short", calendar: "gregory", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}
