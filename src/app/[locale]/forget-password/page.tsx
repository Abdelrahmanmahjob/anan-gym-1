import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ForgotPasswordPage } from "@/components/forgot-password/forgot-password-page";

async function ForgotPasswordContent({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return <ForgotPasswordPage locale={locale} />;
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <Suspense fallback={null}><ForgotPasswordContent {...props} /></Suspense>;
}
