import { notFound } from "next/navigation";
import { Hero } from "@/components/home/hero";
import { Classes } from "@/components/home/classes";
import { Trainers } from "@/components/home/trainers";
import { Plans } from "@/components/home/plans";
import { Services } from "@/components/home/services";
import { AppSection } from "@/components/home/app-section";
import { Reviews } from "@/components/home/reviews";
import { FAQ } from "@/components/home/faq";
import { Marquee } from "@/components/design-system/marquee";
import { HomeMotion } from "@/components/home/home-motion";
import { routing, type AppLocale } from "@/i18n/routing";

type HomePageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) notFound();

  return (
    <main id="main-content">
      <HomeMotion />
      <Hero locale={locale as AppLocale} />
      <Marquee locale={locale as AppLocale} />
      <Services locale={locale as AppLocale} />
      <Classes locale={locale as AppLocale} />
      <Trainers locale={locale as AppLocale} />
      <Plans locale={locale as AppLocale} />
      <AppSection locale={locale as AppLocale} />
      <Reviews locale={locale as AppLocale} />
      <FAQ locale={locale as AppLocale} />
    </main>
  );
}
