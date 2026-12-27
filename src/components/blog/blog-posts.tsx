import { existsSync } from "node:fs";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import { blogPostImages, featuredPostImage } from "./blog-posts-data";
import { BlogPostsInteractive } from "./blog-posts-interactive";

export function BlogPosts({ locale }: { locale: AppLocale }) {
  const availableImages = blogPostImages.map((src) => existsSync(path.join(process.cwd(), "public", src)));
  const hasFeaturedImage = existsSync(path.join(process.cwd(), "public", featuredPostImage));
  return <BlogPostsInteractive locale={locale} availableImages={availableImages} hasFeaturedImage={hasFeaturedImage} />;
}
