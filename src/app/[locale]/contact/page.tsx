import { notFound } from "next/navigation";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactSection } from "@/components/contact/contact-section";
import { routing, type AppLocale } from "@/i18n/routing";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return (
    <main id="main-content">
      <ContactHero locale={locale as AppLocale} />
      <ContactSection locale={locale as AppLocale} />
    </main>
  );
}
