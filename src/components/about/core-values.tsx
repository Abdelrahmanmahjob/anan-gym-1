import type { AppLocale } from "@/i18n/routing";
import { ValuesRail } from "./values-rail";
import { SectionReveal } from "./section-reveal";
import styles from "./core-values.module.css";

const copy = {
  en: {
    eyebrow: "03 — VALUES", title: ["OUR CORE", "VALUES."], subtext: "guide everything we do",
    cards: [
      ["Community", "Building a culture of belonging and encouragement."],
      ["Inclusivity", "Welcoming every body type, ability, and fitness level."],
      ["Innovation", "Delivering modern training methods and technology."],
      ["Personalization", "Shaping programs around each member’s goals."],
    ],
  },
  ar: {
    eyebrow: "03 — القيم", title: ["قيمنا", "الأساسية."], subtext: "توجّه كل ما نقوم به",
    cards: [
      ["المجتمع", "نبني ثقافة الانتماء والتشجيع."],
      ["الشمول", "نرحب بكل أنواع الأجسام والقدرات ومستويات اللياقة."],
      ["الابتكار", "نقدّم أساليب تدريب وتقنيات حديثة."],
      ["التخصيص", "نصمّم البرامج حول أهداف كل عضو."],
    ],
  },
};

export function CoreValues({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section className={styles.section} aria-labelledby="core-values-title" dir={locale === "ar" ? "rtl" : "ltr"}>
      <SectionReveal className={styles.inner}>
        <div className={styles.header} data-reveal="0">
          <div className={styles.heading}>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h2 id="core-values-title" className={styles.title}><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
          </div>
          <p className={styles.subtext}>{t.subtext}</p>
        </div>
        <ValuesRail locale={locale}>
          {t.cards.map(([title, body], index) => (
            <li className={styles.card} key={title} data-reveal={index * 90}>
              <div className={styles.cardTop}>
                <span className={styles.icon} aria-hidden="true">
                  {index === 0 || index === 3
                    ? <span className={index === 0 ? styles.eye : styles.instagram} />
                    : index === 1 ? "◐" : "✦"}
                </span>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              </div>
              <div className={styles.cardCopy}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ValuesRail>
      </SectionReveal>
    </section>
  );
}
