import { notFound } from "next/navigation";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogPosts } from "@/components/blog/blog-posts";
import { routing, type AppLocale } from "@/i18n/routing";

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return (
    <main id="main-content">
      <BlogHero locale={locale as AppLocale} />
      <BlogPosts locale={locale as AppLocale} />
    </main>
  );
}
