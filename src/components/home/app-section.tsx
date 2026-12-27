import type { AppLocale } from "@/i18n/routing";
import styles from "./app-section.module.css";

type AppSectionProps = Readonly<{ locale: AppLocale }>;

const copy = {
  en: {
    eyebrow: "06 — THE APP",
    desktopTitleLines: ["TRAIN.", "TRACK.", "FUEL YOUR", "GOAL."],
    mobileTitleLines: ["TRAIN. TRACK.", "FUEL YOUR GOAL."],
    benefits: [
      "Book classes in two taps",
      "Check in at the door with your QR code",
      "Follow your diet plan and log your meals",
    ],
    mobileBenefits: [
      "Book classes in two taps",
      "Check in with your QR code",
      "Follow your diet plan",
    ],
    greeting: "Good morning,",
    name: "Fahad",
    calories: "KCAL TODAY · GOAL 2,200",
    macros: "Protein 120g · Carbs 180g · Fat 55g",
    mobileMacros: "Protein 120 · Carbs 180 · Fat 55",
    onTrack: "ON TRACK",
    nextClass: "NEXT CLASS",
    className: "Boxing",
    classMeta: "Today · 18:00 · Faisal",
    book: "Book",
    qr: "Show my QR to check in",
    mobileQr: "Show my QR",
    nav: ["Home", "Classes", "Diet", "Profile"],
    mealTitle: "Meal logged",
    mealMeta: "Lunch · 620 kcal",
    classBooked: "+1 class booked",
  },
  ar: {
    eyebrow: "06 — التطبيق",
    desktopTitleLines: ["تمرّن.", "تابع.", "اهتم", "بغذائك."],
    mobileTitleLines: ["تمرّن. تابع.", "اهتم بغذائك."],
    benefits: [
      "احجز الكلاسات بضغطتين",
      "ادخل النادي برمز QR الخاص بك",
      "تابع نظامك الغذائي وسجّل وجباتك",
    ],
    mobileBenefits: [
      "احجز الكلاسات بضغطتين",
      "ادخل برمز QR",
      "تابع نظامك الغذائي",
    ],
    greeting: "صباح الخير،",
    name: "فهد",
    calories: "سعرة اليوم · الهدف 2,200",
    macros: "بروتين 120غ · كارب 180غ · دهون 55غ",
    mobileMacros: "بروتين 120 · كارب 180 · دهون 55",
    onTrack: "على المسار",
    nextClass: "الكلاس القادم",
    className: "ملاكمة",
    classMeta: "اليوم · 18:00 · فيصل",
    book: "احجز",
    qr: "اعرض رمز QR للدخول",
    mobileQr: "اعرض رمز QR",
    nav: ["الرئيسية", "الكلاسات", "التغذية", "حسابي"],
    mealTitle: "تم تسجيل وجبة",
    mealMeta: "الغداء · 620 سعرة",
    classBooked: "+تم حجز كلاس جديد",
  },
} as const;

function AppPhone({ locale }: AppSectionProps) {
  const isArabic = locale === "ar";
  const text = copy[locale];

  return (
    <div aria-label={isArabic ? "واجهة تطبيق النادي" : "Gym app interface"} className={styles.phone} data-home-motion="float" data-node-id={isArabic ? "34:370" : "26:73"} data-locale={locale} role="img">
      <span aria-hidden="true" className={styles.phoneIsland} />
      <span className={styles.phoneTime}>9:41</span>
      <p className={styles.phoneGreeting}>{text.greeting}</p>
      <p className={styles.phoneName}>{text.name}</p>

      <div className={styles.calorieCard}>
        <span className={styles.trackBadge}>{text.onTrack}</span>
        <strong className={styles.calories}>1,850</strong>
        <span className={styles.calorieLabel}>{text.calories}</span>
        <span aria-hidden="true" className={styles.calorieTrack}>
          <span />
        </span>
        <span className={styles.macros}>
          <span className={styles.desktopMacros}>{text.macros}</span>
          <span className={styles.mobileMacros}>{text.mobileMacros}</span>
        </span>
      </div>

      <div className={styles.nextClass}>
        <span className={styles.nextClassLabel}>{text.nextClass}</span>
        <strong>{text.className}</strong>
        <span>{text.classMeta}</span>
        <b>{text.book}</b>
      </div>

      <div className={styles.qrButton}>{text.qr}<span>{text.mobileQr}</span></div>
      <nav aria-hidden="true" className={styles.phoneNav}>
        {text.nav.map((item, index) => <span data-active={index === 2} key={item}>{item}</span>)}
      </nav>
    </div>
  );
}

export function AppSection({ locale }: AppSectionProps) {
  const isArabic = locale === "ar";
  const text = copy[locale];

  return (
    <section aria-labelledby="app-title" className={styles.section} data-locale={locale} data-node-id={isArabic ? "34:330" : "26:33"} dir={isArabic ? "rtl" : "ltr"} id="app">
      <div aria-hidden="true" className={styles.gridLines} />
      <div className={styles.stage}>
      <div className={styles.content}>
        <p className={styles.eyebrow} data-home-motion="start">{text.eyebrow}</p>
        <h2 className={styles.heading} id="app-title" data-home-motion="start">
          <span className={styles.desktopHeading}>
            {text.desktopTitleLines.map((line, index) => <span className={index === 2 ? styles.headingTransparent : index === 3 ? styles.headingAccent : undefined} key={line}>{line}</span>)}
          </span>
          <span className={styles.mobileHeading}>
            {text.mobileTitleLines.map((line, index) => <span className={index === 1 ? styles.headingAccent : undefined} key={line}>{line}</span>)}
          </span>
        </h2>
        <ul className={styles.benefits} data-home-motion="rise">
          {text.benefits.map((benefit, index) => <li key={benefit}><span aria-hidden="true">{index + 1}</span>{benefit}</li>)}
        </ul>
      </div>

      <AppPhone locale={locale} />

      <div aria-hidden="true" className={styles.mealToast} data-home-motion="focus" data-motion-order="2">
        <span className={styles.mealEmoji}>🍽️</span>
        <span><strong>{text.mealTitle}</strong><small>{text.mealMeta}</small></span>
      </div>
      <div aria-hidden="true" className={styles.bookedToast} data-home-motion="focus" data-motion-order="3">{text.classBooked}</div>
      </div>
    </section>
  );
}
