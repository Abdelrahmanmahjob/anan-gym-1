import { notFound } from "next/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { AboutHero } from "@/components/about/hero";
import { WhoWeAre } from "@/components/about/who-we-are";
import { CoreValues } from "@/components/about/core-values";
import { AboutVideo } from "@/components/about/about-video";
import { MeetTheExpert } from "@/components/about/meet-the-expert";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return (
    <main id="main-content">
      <AboutHero locale={locale as AppLocale} />
      <WhoWeAre locale={locale as AppLocale} />
      <CoreValues locale={locale as AppLocale} />
      <AboutVideo locale={locale as AppLocale} />
      <MeetTheExpert locale={locale as AppLocale} />
    </main>
  );
}
