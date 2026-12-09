export type TrainerId = "faisal" | "saad" | "omar" | "majed" | "yousef";

export const trainers: Array<{
  id: TrainerId;
  image: string;
  en: { name: string; role: string; experience: string; alt: string };
  ar: { name: string; role: string; experience: string; alt: string };
}> = [
  {
    id: "faisal",
    image: "/images/home/trainers/faisal-al-harbi.webp",
    en: { name: "FAISAL AL-HARBI", role: "Boxing & conditioning", experience: "9 YEARS EXP.", alt: "Faisal Al-Harbi, boxing and conditioning coach" },
    ar: { name: "فيصل الحربي", role: "ملاكمة ولياقة", experience: "خبرة 9 سنوات", alt: "فيصل الحربي، مدرب الملاكمة واللياقة" },
  },
  {
    id: "saad",
    image: "/images/home/trainers/saad-al-otaibi.webp",
    en: { name: "SAAD AL-OTAIBI", role: "Strength & cycling", experience: "7 YEARS EXP.", alt: "Saad Al-Otaibi, strength and cycling coach" },
    ar: { name: "سعد العتيبي", role: "قوة ودراجات", experience: "خبرة 7 سنوات", alt: "سعد العتيبي، مدرب القوة والدراجات" },
  },
  {
    id: "omar",
    image: "/images/home/trainers/omar-haddad.webp",
    en: { name: "OMAR HADDAD", role: "HIIT & functional", experience: "6 YEARS EXP.", alt: "Omar Haddad, HIIT and functional training coach" },
    ar: { name: "عمر حداد", role: "HIIT وتمارين وظيفية", experience: "خبرة 6 سنوات", alt: "عمر حداد، مدرب تمارين HIIT والتمارين الوظيفية" },
  },
  {
    id: "majed",
    image: "/images/home/trainers/majed-al-shehri.webp",
    en: { name: "MAJED AL-SHEHRI", role: "Boxing & MMA", experience: "11 YEARS EXP.", alt: "Majed Al-Shehri, boxing and MMA coach" },
    ar: { name: "ماجد الشهري", role: "ملاكمة وفنون قتالية", experience: "خبرة 11 سنة", alt: "ماجد الشهري، مدرب الملاكمة والفنون القتالية" },
  },
  {
    id: "yousef",
    image: "/images/home/trainers/yousef-al-dosari.webp",
    en: { name: "YOUSEF AL-DOSARI", role: "Mobility & stretching", experience: "5 YEARS EXP.", alt: "Yousef Al-Dosari, mobility and stretching coach" },
    ar: { name: "يوسف الدوسري", role: "مرونة وإطالة", experience: "خبرة 5 سنوات", alt: "يوسف الدوسري، مدرب المرونة والإطالة" },
  },
];
