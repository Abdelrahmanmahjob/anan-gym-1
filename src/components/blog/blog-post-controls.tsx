"use client";

import { useState } from "react";
import { Link2, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { blogCopy, blogPostSlugs } from "./blog-posts-data";
import styles from "./blog-post.module.css";

export function CopyPostLink({ locale }: { locale: AppLocale }) {
  const [status, setStatus] = useState("");
  const ar = locale === "ar";
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus(ar ? "تم نسخ الرابط" : "Link copied");
    } catch {
      setStatus(ar ? "تعذر نسخ الرابط" : "Could not copy link");
    }
  }
  return (
    <>
      <button className={styles.copyButton} type="button" onClick={copy}>
        <Link2 size={16} aria-hidden="true" /> {ar ? "نسخ الرابط" : "Copy link"}
      </button>
      <span className={styles.copyStatus} role="status">{status}</span>
    </>
  );
}

export function PostSearch({ locale }: { locale: AppLocale }) {
  const [query, setQuery] = useState("");
  const ar = locale === "ar";
  const matches = blogCopy[locale].posts.map((post, index) => ({ post, index }))
    .filter(({ post }) => `${post.title} ${post.category} ${post.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className={styles.searchBox}>
      <label className={styles.searchLabel}>
        <span className={styles.srOnly}>{ar ? "البحث في المقالات" : "Search articles"}</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ar ? "بحث..." : "Search..."} />
        <span className={styles.searchIcon}><Search size={18} aria-hidden="true" /></span>
      </label>
      {query.trim() && <div className={styles.searchResults}>
        {matches.length ? matches.map(({ post, index }) => (
          <Link key={blogPostSlugs[index]} href={`/blog/${blogPostSlugs[index]}`}>{post.title}</Link>
        )) : <p>{ar ? "لا توجد نتائج." : "No matching posts."}</p>}
      </div>}
    </div>
  );
}
