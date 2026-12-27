import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { RegisterPage } from "@/components/register/register-page";

async function RegisterContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return <RegisterPage locale={locale} />;
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <Suspense fallback={null}><RegisterContent {...props} /></Suspense>;
}
