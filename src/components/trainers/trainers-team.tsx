import type { AppLocale } from "@/i18n/routing";
import { TrainersCarousel } from "./trainers-carousel";
import styles from "./trainers-team.module.css";

const copy = {
  en: { eyebrow: "05 — COACHES", title: ["THE PEOPLE", "BEHIND THE REPS."] },
  ar: { eyebrow: "05 — المدربون", title: ["فريق", "التدريب."] },
} satisfies Record<AppLocale, { eyebrow: string; title: string[] }>;

export function TrainersTeam({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section aria-labelledby="trainers-team-title" className={styles.section} dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 className={styles.title} id="trainers-team-title"><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
        </header>
        <TrainersCarousel locale={locale} />
      </div>
    </section>
  );
}
