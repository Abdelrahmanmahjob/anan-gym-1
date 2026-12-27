import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MembershipHero } from "./hero";
import { MembershipPlans } from "./plans";
import { routing, type AppLocale } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: string }> };

export function MembershipPage({ params }: PageProps) {
  return (
    <Suspense fallback={<main id="main-content" aria-busy="true" />}>
      <MembershipContent params={params} />
    </Suspense>
  );
}

async function MembershipContent({ params }: PageProps) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  return (
    <main id="main-content">
      <MembershipHero locale={locale as AppLocale} />
      <MembershipPlans locale={locale as AppLocale} />
    </main>
  );
}
