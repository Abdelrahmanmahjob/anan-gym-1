import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/design-system/button";
import styles from "./hero.module.css";

type HeroProps = Readonly<{ locale: AppLocale }>;

const copy = {
  en: {
    eyebrow: "01 — MOTION THEORY",
    lines: ["MOVE", "LIKE YOU", "MEAN IT."],
    description:
      "Classes, coaches and a plan that fits your week. Start with a free trial, no commitment.",
    primary: "Join now",
    secondary: "Book a free trial",
    stats: [
      { value: "1,200+", label: "MEMBERS" },
      { value: "40+", label: "WEEKLY CLASSES" },
      { value: "12", label: "CERTIFIED COACHES" },
    ],
  },
  ar: {
    eyebrow: "01 — نظرية الحركة",
    lines: ["تحرّك", "بكل", "عزيمة."],
    description:
      "كلاسات ومدربون وباقة تناسب أسبوعك. ابدأ بتجربة مجانية بدون أي التزام.",
    primary: "اشترك الآن",
    secondary: "احجز تجربة مجانية",
    stats: [
      { value: "12", label: "مدرب معتمد" },
      { value: "40+", label: "كلاس أسبوعيًا" },
      { value: "1,200+", label: "عضو" },
    ],
  },
} as const;

const heroImage = "/images/home/hero.webp";

function assetExists(publicPath: string) {
  return existsSync(path.join(process.cwd(), "public", publicPath.slice(1)));
}

export function Hero({ locale }: HeroProps) {
  const isArabic = locale === "ar";
  const content = copy[locale];
  const hasHeroImage = assetExists(heroImage);

  return (
    <section
      aria-labelledby="home-hero-title"
      className={styles.hero}
      data-locale={locale}
      data-node-id={isArabic ? "34:19" : "23:28"}
      data-node-id-mobile={isArabic ? "34:597" : "29:123"}
      dir={isArabic ? "rtl" : "ltr"}
      id="home-hero"
    >
      <div aria-hidden="true" className={styles.grid}>
        {["23:29", "23:30", "23:31", "23:32", "23:33"].map((nodeId, index) => (
          <span
            className={styles.gridLine}
            data-node-id={
              isArabic
                ? ["34:24", "34:23", "34:22", "34:21", "34:20"][index]
                : nodeId
            }
            key={nodeId}
            style={{ left: `${(index + 1) * (100 / 6)}%` }}
          />
        ))}
      </div>

      {hasHeroImage ? (
        <div
          aria-hidden="true"
          className={styles.image}
          data-node-id={isArabic ? "34:25" : "23:36"}
          data-node-id-mobile={isArabic ? "34:598" : "29:124"}
        >
          <Image
            alt=""
            className={styles.photo}
            fill
            priority
            sizes="(max-width: 767px) 560px, 1060px"
            src={heroImage}
          />
          <span
            className={styles.brandTint}
            data-node-id={isArabic ? "4005:3499" : "4005:3494"}
            data-node-id-mobile={isArabic ? "4005:3501" : "4005:3496"}
          />
          <span
            className={styles.blackMatch}
            data-node-id={isArabic ? "34:26" : "23:123"}
            data-node-id-mobile={isArabic ? "34:599" : "29:125"}
          />
          <span className={styles.desktopFade} />
          <span className={styles.desktopBottomFade} />
          <span className={styles.mobileFade} />
        </div>
      ) : null}

      <div className={styles.content}>
        <p
          className={styles.eyebrow}
          data-home-motion="hero"
          data-node-id={isArabic ? "34:29" : "23:38"}
          data-node-id-mobile={isArabic ? "34:601" : "29:127"}
        >
          {content.eyebrow}
        </p>

        <h1 className={styles.headline} id="home-hero-title">
          {content.lines.map((line, index) => (
            <span
              data-home-motion="hero"
              data-motion-order={index + 1}
              className={
                index === 1
                  ? styles.outlineLine
                  : index === 2
                    ? styles.accentLine
                    : styles.solidLine
              }
              data-node-id={
                isArabic
                  ? ["34:31", "34:32", "34:33"][index]
                  : ["23:40", "23:41", "23:42"][index]
              }
              data-node-id-mobile={
                isArabic
                  ? ["34:602", "34:603", "34:604"][index]
                  : ["29:128", "29:129", "29:130"][index]
              }
              key={line}
            >
              {line}
            </span>
          ))}
        </h1>

        <p
          className={styles.description}
          data-home-motion="hero"
          data-motion-order="3"
          data-node-id={isArabic ? "34:34" : "23:43"}
          data-node-id-mobile={isArabic ? "34:605" : "29:131"}
        >
          {content.description}
        </p>

        <div className={styles.actions} data-home-motion="hero" data-motion-order="4">
          <Button
            href="/register"
            className={`${styles.actionButton} ${styles.primaryButton}`}
            direction={isArabic ? "rtl" : "ltr"}
            label={content.primary}
            showArrow
            variant="primary"
          />
          <Button
            className={`${styles.actionButton} ${styles.secondaryButton}`}
            direction={isArabic ? "rtl" : "ltr"}
            label={content.secondary}
            showArrow={false}
            variant="outline"
          />
        </div>

        <div
          aria-label={isArabic ? "إحصائيات ANAN" : "ANAN statistics"}
          className={styles.stats}
          data-home-motion="rise"
        >
          {content.stats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className={styles.slashes}>
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}
