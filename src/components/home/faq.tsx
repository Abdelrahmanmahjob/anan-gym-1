import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/design-system/button";
import { FaqAccordion } from "./faq-accordion";
import { faqContent } from "./faq-data";
import styles from "./faq.module.css";

export function FAQ({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = faqContent[locale];

  return (
    <section aria-labelledby="faq-title" className={styles.section} data-locale={locale} data-node-id={isArabic ? "34:440" : "28:36"} dir={isArabic ? "rtl" : "ltr"} id="faq">
      <div className={styles.stage}>
      <div className={styles.headingGroup}>
        <p className={styles.eyebrow} data-home-motion="fade">{text.eyebrow}</p>
        <h2 id="faq-title" data-home-motion="start">{text.heading.map((line) => <span key={line}>{line}</span>)}</h2>
      </div>
      <div className={styles.contact} data-home-motion="fade">
        <p>{text.contact}</p>
        <Button className={styles.contactButton} direction={isArabic ? "rtl" : "ltr"} label={text.contactButton} showArrow variant="outline" />
      </div>
      <FaqAccordion locale={locale} />
      </div>
    </section>
  );
}
