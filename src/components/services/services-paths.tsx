import { existsSync } from "node:fs";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import { services, pathsCopy } from "./services-paths-data";
import { ServicesPathsRail } from "./services-paths-rail";
import styles from "./services-paths.module.css";

export function ServicesPaths({ locale }: { locale: AppLocale }) {
  const available = Object.fromEntries(services.map((item) => [item.id, existsSync(path.join(process.cwd(), "public", item.image.slice(1)))]));
  const copy = pathsCopy[locale];
  const isArabic = locale === "ar";

  return (
    <section aria-labelledby="services-paths-title" className={styles.section} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h2 className={styles.title} id="services-paths-title"><span>{copy.title[0]}</span><span>{copy.title[1]}</span></h2>
        </header>
        <ServicesPathsRail locale={locale} available={available} />
      </div>
    </section>
  );
}
