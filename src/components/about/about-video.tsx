import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { SectionReveal } from "./section-reveal";
import { AboutVideoPlayer } from "./about-video-player";
import styles from "./about-video.module.css";

const copy = {
  en: {
    eyebrow: "04 — EXPERIENCE",
    title: "EXPERIENCE THE GYM",
    body: "Where your fitness journey thrives",
    play: "Play video",
    close: "Close video",
  },
  ar: {
    eyebrow: "04 — التجربة",
    title: "عِش تجربة النادي",
    body: "حيث تزدهر رحلتك الرياضية",
    play: "تشغيل الفيديو",
    close: "إغلاق الفيديو",
  },
} satisfies Record<AppLocale, { eyebrow: string; title: string; body: string; play: string; close: string }>;

const poster = "/images/about/video-poster.webp";

export function AboutVideo({ locale }: { locale: AppLocale }) {
  const text = copy[locale];
  const hasPoster = existsSync(path.join(process.cwd(), "public", poster.slice(1)));
  return (
    <section className={styles.section} aria-labelledby="about-video-title" dir={locale === "ar" ? "rtl" : "ltr"}>
      <SectionReveal className={styles.inner}>
        <div className={styles.media} data-reveal="0">
          {hasPoster && <Image alt="" fill className={styles.poster} sizes="(max-width: 767px) 350px, 1280px" src={poster} />}
          <span aria-hidden="true" className={styles.gradient} />
          <AboutVideoPlayer label={text.play} closeLabel={text.close} source={process.env.NEXT_PUBLIC_ABOUT_VIDEO_URL} poster={poster} />
          <picture className={styles.ring}>
            <source media="(max-width: 767px)" srcSet={locale === "ar" ? "/icons/about/play-ring-mobile-ar.svg" : "/icons/about/play-ring-mobile-en.svg"} />
            <Image alt="" fill sizes="148px" src="/icons/about/play-ring.svg" />
          </picture>
          <div className={styles.caption} data-reveal="120">
            <p className={styles.eyebrow}>{text.eyebrow}</p>
            <h2 id="about-video-title" className={styles.title}>{text.title}</h2>
            <p className={styles.body}>{text.body}</p>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
