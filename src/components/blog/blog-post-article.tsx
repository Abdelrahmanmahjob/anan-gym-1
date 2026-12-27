import Image from "next/image";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { blogArticles, blogCopy, blogPostImages, blogPostSlugs } from "./blog-posts-data";
import { CopyPostLink, PostSearch } from "./blog-post-controls";
import styles from "./blog-post.module.css";

const dates = ["2026-12-07", "2026-12-04", "2026-12-01"];

export function BlogPostArticle({ locale, index }: { locale: AppLocale; index: number }) {
  const ar = locale === "ar";
  const posts = blogCopy[locale].posts;
  const post = posts[index];
  const article = blogArticles[locale][index];
  const others = posts.map((item, i) => ({ item, i })).filter(({ i }) => i !== index);
  const nextIndex = (index + 1) % posts.length;
  const Forward = ar ? ArrowLeft : ArrowRight;
  const Back = ar ? ArrowRight : ArrowLeft;
  return (
    <section className={styles.articleSection} dir={ar ? "rtl" : "ltr"} aria-label={ar ? "المقال" : "Article"}>
      <div className={styles.articleLayout}>
        <article className={styles.article}>
          <div className={styles.mainImage}>
            <Image src={blogPostImages[index]} alt="" fill sizes="(max-width: 1099px) 100vw, 65vw" />
          </div>
          <div className={styles.metaRow}>
            <span className={styles.chip}>{post.category}</span>
            <span className={styles.pill}><CalendarDays size={14} aria-hidden="true" /><time dateTime={dates[index]}><bdi>{post.date}</bdi></time></span>
            <span className={styles.pill}><Clock size={14} aria-hidden="true" />{ar ? "قراءة في دقيقة" : "1 min read"}</span>
          </div>
          <h2 className={styles.articleTitle}>{post.title}</h2>
          <blockquote className={styles.quote}>{article.quote}</blockquote>
          {article.paragraphs.map((paragraph) => <p className={styles.paragraph} key={paragraph}>{paragraph}</p>)}
          <div className={styles.shareRow}>
            <span className={styles.shareLabel}>{ar ? "مشاركة" : "SHARE"}</span>
            <CopyPostLink locale={locale} />
          </div>
          <div className={styles.bottomRow}>
            <Link className={styles.action} href="/blog"><Back size={16} aria-hidden="true" />{ar ? "العودة للمدونة" : "BACK TO BLOG"}</Link>
            <Link className={styles.nextCard} href={`/blog/${blogPostSlugs[nextIndex]}`}>
              <small>{ar ? "المقال التالي" : "NEXT POST"} <Forward size={14} aria-hidden="true" /></small>
              <strong>{posts[nextIndex].title}</strong>
            </Link>
          </div>
        </article>
        <aside className={styles.side} aria-label={ar ? "المزيد من المقالات" : "More articles"}>
          <PostSearch locale={locale} />
          <section className={styles.panel}>
            <h2>{ar ? "الفئات" : "Categories"}</h2>
            {others.map(({ item }) => (
              <div className={styles.categoryRow} key={item.category}>
                <span>{item.category}</span><span className={styles.count}>1</span>
              </div>
            ))}
          </section>
          <section className={styles.panel}>
            <h2>{ar ? "أحدث المقالات" : "Recent Posts"}</h2>
            {others.map(({ item, i }) => (
              <Link className={styles.recentRow} key={blogPostSlugs[i]} href={`/blog/${blogPostSlugs[i]}`}>
                <span className={styles.thumb}><Image src={blogPostImages[i]} alt="" fill sizes="72px" /></span>
                <div><h3>{item.title}</h3><time dateTime={dates[i]}><bdi>{item.date}</bdi></time></div>
              </Link>
            ))}
          </section>
        </aside>
      </div>
    </section>
  );
}
