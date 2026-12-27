import { notFound } from "next/navigation";
import { TrainersHero } from "@/components/trainers/trainers-hero";
import { TrainersTeam } from "@/components/trainers/trainers-team";
import { routing, type AppLocale } from "@/i18n/routing";

export default async function TrainersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return <main id="main-content"><TrainersHero locale={locale as AppLocale} /><TrainersTeam locale={locale as AppLocale} /></main>;
}
