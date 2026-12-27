"use client";

import { useState } from "react";
import type { AppLocale } from "@/i18n/routing";
import { faqContent } from "./faq-data";
import styles from "./faq.module.css";

export function FaqAccordion({ locale }: { locale: AppLocale }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isArabic = locale === "ar";

  return (
    <div aria-label={isArabic ? "الأسئلة الشائعة" : "Frequently asked questions"} className={styles.accordion} data-node-id={isArabic ? "34:446" : "28:44"}>
      {faqContent[locale].items.map((item, index) => {
        const open = index === openIndex;
        const answerId = `faq-answer-${locale}-${index + 1}`;
        const questionId = `faq-question-${locale}-${index + 1}`;

        return (
          <article className={styles.item} data-open={open} key={item.question} data-home-motion="end" data-motion-order={index % 3}>
            <div className={styles.itemHeader}>
              <button
                aria-controls={answerId}
                aria-expanded={open}
                className={styles.question}
                id={questionId}
                onClick={() => setOpenIndex((current) => current === index ? null : index)}
                type="button"
              >
                <span>{item.question}</span>
                <span aria-hidden="true" className={styles.toggle}>{open ? "−" : "+"}</span>
              </button>
            </div>
            <div aria-hidden={!open} aria-labelledby={questionId} className={styles.answerWrap} data-expanded={open} id={answerId} role="region">
              <div className={styles.answerContent}><p>{item.answer}</p></div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
