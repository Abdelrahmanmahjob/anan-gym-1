import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import { blogArticles, blogPostImages } from "./blog-posts-data";
import styles from "./blog-post.module.css";

export function BlogPostHero({ locale, index }: { locale: AppLocale; index: number }) {
  const ar = locale === "ar";
  const article = blogArticles[locale][index];
  return (
    <section className={styles.hero} dir={ar ? "rtl" : "ltr"}>
      <div className={styles.frame}>
        <div className={styles.row}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>{ar ? "07 — المدونة" : "07 — BLOG"}</p>
            <h1 className={styles.title}>
              <span className={styles.outline}>{article.hero[0]}</span>
              <span className={styles.filled}>{article.hero[1]}</span>
            </h1>
            <nav className={styles.breadcrumb} aria-label={ar ? "مسار التنقل" : "Breadcrumb"}>
              <Link href="/home">{ar ? "الرئيسية" : "Home"}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog">{ar ? "المدونة" : "Blog"}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{article.breadcrumb}</span>
            </nav>
          </div>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Image src={blogPostImages[index]} alt="" fill priority sizes="(max-width: 767px) 100vw, (max-width: 1099px) 560px, 40vw" />
            </div>
            <div className={styles.tag}>
              <span className={styles.bullet} aria-hidden="true">•</span>
              <span className={styles.tagText}>
                <bdi>{ar ? "دقيقة" : "1 min"}</bdi>
                <small>{ar ? "مدة القراءة" : "READ TIME"}</small>
              </span>
            </div>
          </div>
          <p className={styles.vertical} aria-hidden="true">
            {ar ? "تأسس 2026 · الرياض · عنان للاستدامة" : "EST. 2026 · RIYADH · ANAN SUSTAINABILITY"}
          </p>
        </div>
      </div>
      <Marquee locale={locale} variant="about" />
    </section>
  );
}
