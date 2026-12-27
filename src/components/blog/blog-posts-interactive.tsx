"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { blogCopy, blogPostImages, blogPostSlugs, featuredPostImage } from "./blog-posts-data";
import styles from "./blog-posts.module.css";

function PostImage({ src, exists }: { src: string; exists: boolean }) {
  return (
    <div className={styles.image}>
      {exists && <Image src={src} alt="" fill sizes="(max-width: 767px) 100vw, 300px" />}
    </div>
  );
}

function normalizeSearch(value: string) {
  return value.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "").trim();
}

export function BlogPostsInteractive({ locale, availableImages, hasFeaturedImage }: {
  locale: AppLocale;
  availableImages: boolean[];
  hasFeaturedImage: boolean;
}) {
  const t = blogCopy[locale];
  const rtl = locale === "ar";
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(normalizeSearch(input)), 300);
    return () => window.clearTimeout(timer);
  }, [input]);

  const results = t.posts.map((post, index) => ({ post, index })).filter(({ post }) =>
    !query || normalizeSearch([post.title, post.description, post.category, post.date].join(" ")).includes(query)
  );
  return (
    <section className={styles.section} dir={rtl ? "rtl" : "ltr"} aria-label={rtl ? "مقالات المدونة" : "Blog posts"}>
      <div className={styles.layout}>
        <div className={styles.searchArea}>
          <div className={styles.search}>
            <Search aria-hidden="true" size={20} />
            <input
              type="search"
              placeholder={t.search}
              aria-label={t.search}
              aria-controls="blog-results"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
          </div>
          <p className={styles.resultStatus} role="status" aria-live="polite">
            {query && (rtl
              ? results.length === 0 ? "لا نتائج"
                : results.length === 1 ? "نتيجة واحدة"
                : results.length === 2 ? "نتيجتان" : `${results.length} نتائج`
              : `${results.length} ${results.length === 1 ? "result" : "results"}`)}
          </p>
        </div>
        <div className={styles.posts} id="blog-results">
          {results.length === 0 && <p className={styles.empty}>{rtl ? "لا توجد مقالات مطابقة." : "No matching posts."}</p>}
          {results.map(({ post, index }) => (
            <article className={index === 0 ? styles.featured : styles.card} key={post.title}>
              <Link className={styles.cardLink} href={`/blog/${blogPostSlugs[index]}`} aria-label={post.title}>
              {index === 0 && hasFeaturedImage && (
                <div className={styles.featuredPhoto} aria-hidden="true">
                  <Image src={featuredPostImage} alt="" fill sizes="(max-width: 1099px) 100vw, 65vw" />
                </div>
              )}
              {index > 0 && <PostImage src={blogPostImages[index]} exists={availableImages[index]} />}
              <div className={styles.details}>
                <div className={styles.meta}>
                  <span className={styles.category}>{post.category}</span>
                  <time className={styles.date} dateTime={["2026-12-07", "2026-12-04", "2026-12-01"][index]}><bdi>{post.date}</bdi></time>
                </div>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <span className={styles.more}>
                  <span>{t.more}</span><Arrow aria-hidden="true" size={18} />
                </span>
              </div>
              </Link>
            </article>
          ))}
        </div>
        <aside className={styles.sidebar}>
          <section className={styles.panel}>
            <h2>{t.categories}</h2>
            {t.categoryNames.map((category) => (
              <div className={styles.categoryRow} key={category}>
                <span>{category}</span><Chevron aria-hidden="true" size={18} />
              </div>
            ))}
          </section>
          {results.some(({ index }) => index > 0) && <section className={styles.panel}>
            <h2>{t.recent}</h2>
            {results.filter(({ index }) => index > 0).map(({ post, index }) => (
              <Link className={styles.recent} key={post.title} href={`/blog/${blogPostSlugs[index]}`}>
                <PostImage src={blogPostImages[index]} exists={availableImages[index]} />
                <div><h3>{post.title}</h3><span className={styles.date}><bdi>{post.date}</bdi></span></div>
              </Link>
            ))}
          </section>}
        </aside>
      </div>
    </section>
  );
}
