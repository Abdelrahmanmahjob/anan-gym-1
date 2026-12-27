import { notFound } from "next/navigation";
import { ClassesHero } from "@/components/classes/classes-hero";
import { ClassesSchedule } from "@/components/classes/classes-schedule";
import { routing, type AppLocale } from "@/i18n/routing";

type ClassesPageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export default async function ClassesPage({ params }: ClassesPageProps) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();

  return <main id="main-content"><ClassesHero locale={locale as AppLocale} /><ClassesSchedule locale={locale as AppLocale} /></main>;
}
