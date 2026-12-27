import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BlogPostHero } from "@/components/blog/blog-post-hero";
import { BlogPostArticle } from "@/components/blog/blog-post-article";
import { blogPostSlugs } from "@/components/blog/blog-posts-data";
import { routing, type AppLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return blogPostSlugs.map((slug) => ({ slug }));
}

export default function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  return (
    <Suspense fallback={<main id="main-content" aria-busy="true" />}>
      <ResolvedBlogPost params={params} />
    </Suspense>
  );
}

async function ResolvedBlogPost({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  const index = blogPostSlugs.findIndex((item) => item === slug);
  if (index < 0) notFound();
  return (
    <main id="main-content">
      <BlogPostHero locale={locale as AppLocale} index={index} />
      <BlogPostArticle locale={locale as AppLocale} index={index} />
    </main>
  );
}
