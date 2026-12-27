import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ServiceDetailsHero } from "@/components/services/service-details-hero";
import { ServiceDetailsIntro } from "@/components/services/service-details-intro";
import { ServiceDetailsPackages } from "@/components/services/service-details-packages";
import { ServiceDetailsMoreServices } from "@/components/services/service-details-more-services";
import { services } from "@/components/services/services-paths-data";
import { routing, type AppLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export default function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<main aria-busy="true" id="main-content" />}>
      <ResolvedServiceDetailsPage params={params} />
    </Suspense>
  );
}

async function ResolvedServiceDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();
  const appLocale = locale as AppLocale;

  return (
    <main id="main-content">
      <ServiceDetailsHero locale={appLocale} service={service} />
      <ServiceDetailsIntro locale={appLocale} service={service} />
      <ServiceDetailsPackages locale={appLocale} service={service} />
      <ServiceDetailsMoreServices current={service.id} locale={appLocale} />
    </main>
  );
}
