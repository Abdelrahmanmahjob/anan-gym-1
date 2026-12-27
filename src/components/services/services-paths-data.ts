import type { AppLocale } from "@/i18n/routing";

export type ServicePackage = {
  name: string;
  price: string;
  suffix: string;
  feature: string;
};

export const services = [
  {
    id: "strength-training",
    image: "/images/home/services/strength-program.webp",
    heroImage: "/images/service-details/hero.webp",
    alt: { en: "Strength training in the gym", ar: "تدريب القوة داخل النادي" },
    title: { en: "Strength Training", ar: "تدريب القوة" },
    description: {
      en: "Build muscle and increase stamina.",
      ar: "ابنِ العضلات وعزّز قدرتك على التحمل.",
    },
    price: "249",
    introTitle: { en: ["STRENGTH", "TRAINING."], ar: ["تدريب", "القوة."] },
    subtitle: {
      en: "Build muscle and increase stamina.",
      ar: "ابنِ العضلات وارفع تحملك.",
    },
    detail: {
      en: "Progressive strength sessions with coaching cues, form support, and programming that scales with you.",
      ar: "حصص قوة متدرجة مع توجيه المدرب وتصحيح الأداء وبرنامج يتطور معك.",
    },
    packages: {
      en: [
        {
          name: "SINGLE SESSION",
          price: "80",
          suffix: "/ session",
          feature:
            "Join a coached strength session. Includes form guidance and gym floor access.",
        },
        {
          name: "8-SESSION PACK",
          price: "560",
          suffix: "/ 8 sessions",
          feature:
            "Save with a bundle of strength sessions. Use within 60 days of purchase.",
        },
      ],
      ar: [
        {
          name: "حصة واحدة",
          price: "80",
          suffix: "/ للحصة",
          feature:
            "انضم إلى حصة قوة مع مدرب. تشمل توجيه الأداء والدخول إلى صالة التدريب.",
        },
        {
          name: "باقة 8 حصص",
          price: "560",
          suffix: "/ لـ 8 حصص",
          feature: "وفّر مع مجموعة حصص قوة. استخدمها خلال 60 يوماً من الشراء.",
        },
      ],
    },
  },
  {
    id: "cardio-blast",
    image: "/images/home/services/indoor-cycling.webp",
    heroImage: "/images/service-details/more-services/cardio-blast.webp",
    alt: { en: "Cardio and combat training", ar: "تمارين الكارديو والقتال" },
    title: { en: "Cardio Blast", ar: "كارديو مكثف" },
    description: {
      en: "Heart health and weight loss.",
      ar: "صحة القلب وخسارة الوزن.",
    },
    price: "179",
    introTitle: { en: ["CARDIO", "BLAST."], ar: ["كارديو", "مكثف."] },
    subtitle: {
      en: "Build endurance and support heart health.",
      ar: "عزّز قدرتك على التحمل وادعم صحة قلبك.",
    },
    detail: {
      en: "High-energy intervals and coached conditioning help you build stamina at a pace that suits your training.",
      ar: "تمارين متقطعة بإيقاع عالٍ ولياقة بإشراف مدرب تساعدك على بناء التحمل وفق وتيرة تدريبك.",
    },
    packages: {
      en: [
        {
          name: "SINGLE SESSION",
          price: "65",
          suffix: "/ session",
          feature:
            "A coached cardio session with warm-up, interval training, and cooldown.",
        },
        {
          name: "8-SESSION PACK",
          price: "440",
          suffix: "/ 8 sessions",
          feature:
            "Eight coached cardio sessions to build a consistent training rhythm.",
        },
      ],
      ar: [
        {
          name: "حصة واحدة",
          price: "65",
          suffix: "/ للحصة",
          feature:
            "حصة كارديو بإشراف مدرب تشمل الإحماء والتمارين المتقطعة والتهدئة.",
        },
        {
          name: "باقة 8 حصص",
          price: "440",
          suffix: "/ لـ 8 حصص",
          feature: "ثماني حصص كارديو بإشراف مدرب لبناء روتين تدريبي منتظم.",
        },
      ],
    },
  },
  {
    id: "flexibility",
    image: "/images/home/services/recovery-zone.webp",
    heroImage: "/images/service-details/more-services/flexibility.webp",
    alt: {
      en: "Gym recovery and mobility area",
      ar: "منطقة الاستشفاء والمرونة في النادي",
    },
    title: { en: "Flexibility", ar: "المرونة" },
    description: {
      en: "Clarity, mobility, and recovery.",
      ar: "صفاء وحركة واستشفاء.",
    },
    price: "89",
    introTitle: {
      en: ["FLEXIBILITY", "& MOBILITY."],
      ar: ["المرونة", "والحركة."],
    },
    subtitle: {
      en: "Move freely and recover with confidence.",
      ar: "تحرك بحرية واستشفِ بثقة.",
    },
    detail: {
      en: "Guided mobility and stretching sessions support comfortable movement and recovery alongside your training routine.",
      ar: "جلسات مرونة وإطالة بإشراف تساعدك على تحسين الحركة والاستشفاء ضمن روتينك التدريبي.",
    },
    packages: {
      en: [
        {
          name: "SINGLE SESSION",
          price: "70",
          suffix: "/ session",
          feature:
            "A guided mobility session with stretching and recovery work.",
        },
        {
          name: "8-SESSION PACK",
          price: "480",
          suffix: "/ 8 sessions",
          feature:
            "Eight guided sessions to build a regular mobility and recovery routine.",
        },
      ],
      ar: [
        {
          name: "حصة واحدة",
          price: "70",
          suffix: "/ للحصة",
          feature: "جلسة مرونة بإشراف تشمل الإطالة وتمارين الاستشفاء.",
        },
        {
          name: "باقة 8 حصص",
          price: "480",
          suffix: "/ لـ 8 حصص",
          feature: "ثماني جلسات لبناء روتين منتظم للمرونة والاستشفاء.",
        },
      ],
    },
  },
  {
    id: "personal-coaching",
    image: "/images/home/services/personal-training.webp",
    heroImage: "/images/service-details/more-services/personal-coaching.webp",
    alt: { en: "Personal training coach", ar: "مدرب تدريب شخصي" },
    title: { en: "Personal Coaching", ar: "تدريب شخصي" },
    description: { en: "One-to-one trainer support.", ar: "دعم مدرب فردي." },
    price: "199",
    introTitle: { en: ["PERSONAL", "COACHING."], ar: ["تدريب", "شخصي."] },
    subtitle: {
      en: "Coaching shaped around your goals.",
      ar: "تدريب مصمم ليتوافق مع أهدافك.",
    },
    detail: {
      en: "Work one-to-one with a coach to plan sessions, refine technique, and stay consistent as your training progresses.",
      ar: "تدرب بشكل فردي مع مدرب يخطط حصصك ويساعدك على تحسين أدائك والاستمرار مع تقدمك.",
    },
    packages: {
      en: [
        {
          name: "SINGLE SESSION",
          price: "150",
          suffix: "/ session",
          feature:
            "A one-to-one coaching session tailored to your current training goals.",
        },
        {
          name: "8-SESSION PACK",
          price: "1,080",
          suffix: "/ 8 sessions",
          feature:
            "Eight personal coaching sessions to support steady progress over time.",
        },
      ],
      ar: [
        {
          name: "حصة واحدة",
          price: "150",
          suffix: "/ للحصة",
          feature: "حصة تدريب فردية تناسب أهدافك التدريبية الحالية.",
        },
        {
          name: "باقة 8 حصص",
          price: "1,080",
          suffix: "/ لـ 8 حصص",
          feature: "ثماني حصص تدريب شخصي لدعم تقدمك بشكل مستمر.",
        },
      ],
    },
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

export const pathsCopy = {
  en: {
    eyebrow: "02 — PATHS",
    title: ["CHOOSE OUR PATH", "TO FITNESS."],
    cta: "View service",
    label: "Training paths",
  },
  ar: {
    eyebrow: "02 — المسارات",
    title: ["اختر مسارك", "نحو اللياقة."],
    cta: "عرض الخدمة",
    label: "مسارات التدريب",
  },
} satisfies Record<
  AppLocale,
  { eyebrow: string; title: [string, string]; cta: string; label: string }
>;
