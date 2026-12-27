import { notFound } from "next/navigation";
import { LegalHero } from "@/components/legal/legal-hero";
import { LegalContent } from "@/components/legal/legal-content";
import { routing, type AppLocale } from "@/i18n/routing";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return (
    <main id="main-content">
      <LegalHero locale={locale as AppLocale} page="privacy" />
      <LegalContent locale={locale as AppLocale} page="privacy" />
    </main>
  );
}
