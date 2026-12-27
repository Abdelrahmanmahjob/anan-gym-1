import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { SectionReveal } from "./section-reveal";
import styles from "./who-we-are.module.css";

const copy = {
  en: {
    eyebrow: "02 — WHO WE ARE", title: ["EMPOWERING YOUR", "FITNESS JOURNEY."],
    body: "Welcome to Anan Sustainability, where a healthier, happier you starts with personalized training and a supportive community. Our studio is a space for transformation, where people of every fitness level come together to reach their goals. With a focus on innovation and inclusivity, training here is more than a workout — it's a lifestyle.",
    badge: "Certified coaches", labels: ["YEARS OF EXPERIENCE", "EXPERT COACHES", "MEMBER SATISFACTION"],
    photos: ["An athlete gripping a loaded barbell", "A kettlebell and skipping rope on the gym floor"],
  },
  ar: {
    eyebrow: "02 — من نحن", title: ["ندعم رحلتك", "الرياضية."],
    body: "مرحباً بك في ", bodyEnd: "، حيث تبدأ نسخة أصح وأسعد منك بتدريب مخصص ومجتمع داعم. الاستوديو مساحة للتحول، يجتمع فيها الجميع مهما كان مستواهم للوصول إلى أهدافهم. ومع التركيز على الابتكار والشمول، التدريب هنا أسلوب حياة وليس مجرد تمرين.",
    badge: "مدربون معتمدون", labels: ["سنوات من الخبرة", "مدربًا خبيرًا", "رضا الأعضاء"],
    photos: ["رياضي يمسك بقضيب أوزان", "كرة حديدية وحبل قفز على أرضية النادي"],
  },
};

export function WhoWeAre({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  return (
    <section className={styles.section} aria-labelledby="who-we-are-title" dir={locale === "ar" ? "rtl" : "ltr"}>
      <SectionReveal className={styles.row}>
        <div className={styles.collage} data-reveal="0">
          <div className={styles.firstPhoto}>
            <Image src="/images/about/who-we-are-photo-1.webp" alt={t.photos[0]} fill sizes="(max-width: 767px) 72vw, 400px" />
          </div>
          <div className={styles.secondPhoto}>
            <Image src="/images/about/who-we-are-photo-2.webp" alt={t.photos[1]} fill sizes="(max-width: 767px) 49vw, 250px" />
          </div>
          <div className={styles.badge}><span aria-hidden="true">✓</span>{t.badge}</div>
        </div>
        <div className={styles.column} data-reveal="100">
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 className={styles.title} id="who-we-are-title">
            <span>{t.title[0]}</span><span>{t.title[1]}</span>
          </h2>
          <p className={styles.body}>{t.body}{locale === "ar" && <><bdi dir="ltr">Anan Sustainability</bdi>{copy.ar.bodyEnd}</>}</p>
          <ul className={styles.stats}>
            {["10+", "50+", "98%"].map((value, index) => (
              <li key={value} data-reveal={index * 80}><bdi dir="ltr">{value}</bdi><span>{t.labels[index]}</span></li>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
