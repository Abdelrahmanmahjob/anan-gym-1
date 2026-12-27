import type { AppLocale } from "@/i18n/routing";
import { termsCopy } from "./terms-copy";
import { privacyCopy } from "./privacy-copy";
import type { LegalPage } from "./legal-hero";
import { LegalNavigation } from "./legal-navigation";
import styles from "./legal-content.module.css";

export function LegalContent({ locale, page }: { locale: AppLocale; page: LegalPage }) {
  const sections = (page === "terms" ? termsCopy : privacyCopy)[locale];
  return (
    <div className={styles.content} dir={locale === "ar" ? "rtl" : "ltr"}>
      <LegalNavigation locale={locale} page={page} headings={sections.map(({ heading }) => heading)} />
      <div className={styles.sections}>
        {sections.map(({ heading, body }, index) => {
          const id = `${page}-section-${index + 1}`;
          return (
            <section className={styles.section} key={id} aria-labelledby={id}>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.text}>
                <h2 id={id}>{heading}</h2>
                <p>{body}</p>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
