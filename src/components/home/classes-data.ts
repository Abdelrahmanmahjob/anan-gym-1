export type ClassId = "boxing" | "hiit" | "cycle" | "strength";
export type Weekday = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";

export const classCards: Array<{
  id: ClassId;
  image: string;
  en: { title: string; detail: string; accessibleName: string };
  ar: { title: string; detail: string; accessibleName: string };
}> = [
  {
    id: "boxing",
    image: "/images/home/classes/boxing.webp",
    en: { title: "BOXING", detail: "45 MIN · ALL LEVELS", accessibleName: "Boxing class" },
    ar: { title: "ملاكمة", detail: "45 دقيقة · كل المستويات", accessibleName: "كلاس ملاكمة" },
  },
  {
    id: "hiit",
    image: "/images/home/classes/hiit.webp",
    en: { title: "HIIT", detail: "30 MIN · INTERMEDIATE", accessibleName: "HIIT class" },
    ar: { title: "HIIT", detail: "30 دقيقة · متوسط", accessibleName: "كلاس HIIT" },
  },
  {
    id: "cycle",
    image: "/images/home/classes/cycle.webp",
    en: { title: "CYCLE", detail: "45 MIN · ALL LEVELS", accessibleName: "Cycling class" },
    ar: { title: "دراجات", detail: "45 دقيقة · كل المستويات", accessibleName: "كلاس دراجات" },
  },
  {
    id: "strength",
    image: "/images/home/classes/strength.webp",
    en: { title: "STRENGTH", detail: "60 MIN · BEGINNER+", accessibleName: "Strength class" },
    ar: { title: "قوة", detail: "60 دقيقة · مبتدئ فأعلى", accessibleName: "كلاس قوة" },
  },
];

export const weekdays: Array<{
  id: Weekday;
  en: { short: string; date: string };
  ar: { short: string; date: string };
}> = [
  { id: "sun", en: { short: "SUN", date: "SUN 06" }, ar: { short: "أحد", date: "الأحد 06" } },
  { id: "mon", en: { short: "MON", date: "MON 07" }, ar: { short: "اثنين", date: "الاثنين 07" } },
  { id: "tue", en: { short: "TUE", date: "TUE 08" }, ar: { short: "ثلاثاء", date: "الثلاثاء 08" } },
  { id: "wed", en: { short: "WED", date: "WED 09" }, ar: { short: "أربعاء", date: "الأربعاء 09" } },
  { id: "thu", en: { short: "THU", date: "THU 10" }, ar: { short: "خميس", date: "الخميس 10" } },
  { id: "fri", en: { short: "FRI", date: "FRI 11" }, ar: { short: "جمعة", date: "الجمعة 11" } },
  { id: "sat", en: { short: "SAT", date: "SAT 12" }, ar: { short: "سبت", date: "السبت 12" } },
];

export const classSchedule = {
  sun: [
    {
      time: "06:00",
      en: { title: "Morning HIIT", coach: "Omar", availability: "4 SPOTS LEFT", mobileMeta: "Omar · 4 spots" },
      ar: { title: "HIIT الصباح", coach: "عمر", availability: "متبقي 4 أماكن", mobileMeta: "عمر · 4 أماكن" },
      status: "available",
    },
    {
      time: "07:30",
      en: { title: "Strength Basics", coach: "Saad", availability: "8 SPOTS LEFT", mobileMeta: "Saad · 8 spots" },
      ar: { title: "أساسيات القوة", coach: "سعد", availability: "متبقي 8 أماكن", mobileMeta: "سعد · 8 أماكن" },
      status: "available",
    },
    {
      time: "18:00",
      en: { title: "Boxing", coach: "Faisal", availability: "2 SPOTS LEFT", mobileMeta: "Faisal · 2 spots" },
      ar: { title: "ملاكمة", coach: "فيصل", availability: "متبقي مكانان", mobileMeta: "فيصل · مكانان" },
      status: "available",
    },
    {
      time: "20:00",
      en: { title: "Cycle Night", coach: "Saad", availability: "FULL", mobileMeta: "Saad · Full" },
      ar: { title: "ليلة الدراجات", coach: "سعد", availability: "مكتمل", mobileMeta: "سعد · مكتمل" },
      status: "full",
    },
  ],
};
