import { notFound } from "next/navigation";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesPaths } from "@/components/services/services-paths";
import { routing, type AppLocale } from "@/i18n/routing";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  const appLocale = locale as AppLocale;

  return (
    <main id="main-content">
      <ServicesHero locale={appLocale} />
      <ServicesPaths locale={appLocale} />
    </main>
  );
}
