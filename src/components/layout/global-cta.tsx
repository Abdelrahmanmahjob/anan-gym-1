import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Button } from "@/components/design-system/button";
import styles from "./global-cta.module.css";

const backgroundImage = "/images/shared/cta/cta-background.webp";

const copy = {
  en: {
    headline: ["YOUR NEXT MOVE", "STARTS NOW."],
    description: "First class free. No joining fee. No long-term contract.",
    mobileDescription: "First class free. No joining fee.",
    join: "Join now",
    trial: "Book a free trial",
  },
  ar: {
    headline: ["خطوتك القادمة", "تبدأ الآن."],
    description: "أول كلاس مجانًا. بدون رسوم تسجيل. بدون عقود طويلة.",
    mobileDescription: "أول كلاس مجانًا. بدون رسوم تسجيل.",
    join: "اشترك الآن",
    trial: "احجز تجربة مجانية",
  },
} as const;

function hasPublicAsset(assetPath: string) {
  return existsSync(path.join(process.cwd(), "public", assetPath.slice(1)));
}

export function GlobalCTA({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const hasImage = hasPublicAsset(backgroundImage);

  return (
    <section
      aria-labelledby="global-cta-title"
      className={styles.section}
      data-locale={locale}
      data-node-id={isArabic ? "34:478" : "28:77"}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {hasImage && (
        <Image
          alt=""
          className={styles.backgroundImage}
          fill
          priority={false}
          sizes="100vw"
          src={backgroundImage}
        />
      )}
      <span aria-hidden="true" className={styles.overlay} />
      <h2 className={styles.headline} id="global-cta-title">
        <span>{text.headline[0]}</span>
        <span>{text.headline[1]}</span>
      </h2>
      <p className={styles.description}>
        <span className={styles.desktopDescription}>{text.description}</span>
        <span className={styles.mobileDescription}>
          {text.mobileDescription}
        </span>
      </p>
      <div className={styles.actions}>
        <Button
          href="/register"
          className={styles.joinButton}
          direction={isArabic ? "rtl" : "ltr"}
          label={text.join}
          showArrow
          variant="primary"
        />
        <Button
          className={styles.trialButton}
          direction={isArabic ? "rtl" : "ltr"}
          label={text.trial}
          showArrow={false}
          variant="outline"
        />
      </div>
    </section>
  );
}
