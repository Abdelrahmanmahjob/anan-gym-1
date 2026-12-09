import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/design-system/button";
import styles from "./services.module.css";

type Service = {
  image: string;
  en: { title: string; description: string; price: string };
  ar: { title: string; description: string; price: string };
  alt: { en: string; ar: string };
};

const services: Service[] = [
  {
    image: "/images/home/services/personal-training.webp",
    en: {
      title: "Personal training",
      description: "One-on-one sessions with a plan built around your goal.",
      price: "199",
    },
    ar: {
      title: "تدريب شخصي",
      description: "جلسات فردية بخطة مبنية على هدفك.",
      price: "199",
    },
    alt: { en: "Personal training", ar: "تدريب شخصي" },
  },
  {
    image: "/images/home/services/group-classes.webp",
    en: {
      title: "Group classes",
      description: "HIIT, cycling, boxing and strength, every day.",
      price: "149",
    },
    ar: {
      title: "كلاسات جماعية",
      description: "HIIT ودراجات وملاكمة وقوة، كل يوم.",
      price: "149",
    },
    alt: { en: "Group fitness classes", ar: "كلاسات لياقة جماعية" },
  },
  {
    image: "/images/home/services/boxing-combat.webp",
    en: {
      title: "Boxing & combat",
      description:
        "Technique, pad work and conditioning with certified coaches.",
      price: "179",
    },
    ar: {
      title: "ملاكمة وفنون قتالية",
      description: "تكنيك وتمارين بالأكف ولياقة مع مدربين معتمدين.",
      price: "179",
    },
    alt: {
      en: "Boxing and combat training",
      ar: "تدريب الملاكمة والفنون القتالية",
    },
  },
  {
    image: "/images/home/services/strength-program.webp",
    en: {
      title: "Strength program",
      description: "A 12-week progressive plan with regular check-ins.",
      price: "249",
    },
    ar: {
      title: "برنامج القوة",
      description: "خطة متدرجة لـ 12 أسبوع مع متابعة دورية.",
      price: "249",
    },
    alt: { en: "Strength training program", ar: "برنامج تدريب القوة" },
  },
  {
    image: "/images/home/services/indoor-cycling.webp",
    en: {
      title: "Indoor cycling",
      description: "Rhythm rides in a dedicated studio.",
      price: "99",
    },
    ar: {
      title: "ركوب الدراجات",
      description: "جلسات بإيقاع في استوديو مخصص.",
      price: "99",
    },
    alt: { en: "Indoor cycling studio", ar: "استوديو ركوب الدراجات" },
  },
  {
    image: "/images/home/services/recovery-zone.webp",
    en: {
      title: "Recovery zone",
      description: "Sauna, steam and guided stretching.",
      price: "89",
    },
    ar: {
      title: "منطقة الاستشفاء",
      description: "ساونا وبخار وإطالة بإشراف.",
      price: "89",
    },
    alt: { en: "Gym recovery zone", ar: "منطقة الاستشفاء في النادي" },
  },
];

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
          <div className={styles.headingBlock}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h2 className={styles.heading} id="services-title">
              <span>{copy.heading[0]}</span>
              <span className={styles.headingAccent}>{copy.heading[1]}</span>
            </h2>
          </div>
          <div className={styles.intro}>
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
              label={copy.cta}
              showArrow
              variant="outline"
            />
          </div>
        </header>

        <ul aria-label={copy.label} className={styles.grid}>
          {services.map((service, index) => {
            const item = service[locale];
            const imageExists = hasPublicAsset(service.image);
            const currencyIconExists = hasPublicAsset("/icons/saudi-riyal.svg");

            return (
              <li className={styles.card} key={service.image}>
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
