import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/design-system/button";
import { services } from "@/components/services/services-paths-data";
import styles from "./services.module.css";

function hasPublicAsset(publicPath: string) {
  return existsSync(path.join(process.cwd(), "public", publicPath.slice(1)));
}

export function Services({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const copy = isArabic
    ? {
        eyebrow: "02 — خدماتنا",
        heading: ["خدمات", "تناسبك."],
        description:
          "تدريب وتوجيه واستشفاء تحت سقف واحد. اختر الخدمة، شوف السعر، واحجز بخطوات بسيطة.",
        mobileDescription:
          "تدريب وتوجيه واستشفاء تحت سقف واحد. اختر الخدمة واحجز بخطوات بسيطة.",
        cta: "اكتشف الخدمات",
        startsAt: "يبدأ من",
        currencyName: "ريال سعودي",
        label: "الخدمات",
      }
    : {
        eyebrow: "02 — SERVICES",
        heading: ["WHAT WE", "OFFER."],
        description:
          "Training, coaching and recovery under one roof. Pick a service, check the starting price and book in a few taps.",
        mobileDescription:
          "Training, coaching and recovery under one roof. Pick a service and book in a few taps.",
        cta: "Explore services",
        startsAt: "FROM",
        currencyName: "Saudi riyals",
        label: "Services",
      };

  return (
    <section
      aria-labelledby="services-title"
      className={styles.section}
      dir={isArabic ? "rtl" : "ltr"}
      id="about"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headingBlock} data-home-motion="start">
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 className={styles.heading} id="services-title">
              <span>{copy.heading[0]}</span>
              <span className={styles.headingAccent}>{copy.heading[1]}</span>
            </h2>
          </div>
          <div className={styles.intro} data-home-motion="end">
            <p className={styles.description}>
              <span className={styles.desktopDescription}>
                {copy.description}
              </span>
              <span className={styles.mobileDescription}>
                {copy.mobileDescription}
              </span>
            </p>
            <Button
              className={styles.cta}
              direction={isArabic ? "rtl" : "ltr"}
              href={`/${locale}/services`}
              label={copy.cta}
              showArrow
              variant="outline"
            />
          </div>
        </header>

        <ul aria-label={copy.label} className={styles.grid}>
          {services.map((service, index) => {
            const item = {
              title: service.title[locale],
              description: service.description[locale],
              price: service.price,
            };
            const imageExists = hasPublicAsset(service.image);
            const currencyIconExists = hasPublicAsset("/icons/saudi-riyal.svg");

            return (
              <li className={styles.card} key={service.id} data-home-motion="rise" data-motion-order={index % 4}>
                <Link aria-label={`${copy.cta}: ${item.title}`} className={styles.cardLink} href={`/services/${service.id}`}>
                <div className={styles.imageFrame}>
                  {imageExists && (
                    <Image
                      alt={service.alt[locale]}
                      className={styles.cardImage}
                      fill
                      sizes="(max-width: 767px) 164px, (max-width: 1279px) 30vw, 400px"
                      src={service.image}
                    />
                  )}
                  <span aria-hidden="true" className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                  <div
                    aria-label={`${copy.startsAt} ${item.price} ${copy.currencyName}`}
                    className={styles.price}
                  >
                    <span className={styles.priceLabel}>{copy.startsAt}</span>
                    {currencyIconExists && (
                      <Image
                        alt=""
                        aria-hidden="true"
                        className={styles.currencyIcon}
                        height={16}
                        src={"/icons/saudi-riyal.svg"}
                        width={16}
                      />
                    )}
                    <span className={styles.amount}>{item.price}</span>
                  </div>
                </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
