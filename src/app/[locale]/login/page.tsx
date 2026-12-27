import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { LoginPage } from "@/components/login/login-page";

type Props = { params: Promise<{ locale: string }> };

async function LoginContent({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return <LoginPage locale={locale} />;
}

export default function Page(props: Props) {
  return <Suspense fallback={null}><LoginContent {...props} /></Suspense>;
}
