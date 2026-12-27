import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  Alexandria,
  Archivo,
  Inter,
  Readex_Pro,
  Roboto,
  Space_Grotesk,
} from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { GlobalCTA } from "@/components/layout/global-cta";
import { RouteGlobalCTA } from "@/components/layout/route-global-cta";
import { SiteFooter } from "@/components/layout/site-footer";
import { routing } from "@/i18n/routing";
import "../globals.css";
import "@/components/design-system/design-system.css";

const displayEnglish = Archivo({
  subsets: ["latin"],
  weight: "900",
  style: "italic",
  variable: "--font-display-en",
  display: "swap",
});

const bodyEnglish = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body-en",
  display: "swap",
});

const labelsEnglish = Space_Grotesk({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-label-en",
  display: "swap",
});

const displayArabic = Alexandria({
  subsets: ["arabic", "latin"],
  weight: "900",
  variable: "--font-display-ar",
  display: "swap",
});

const bodyArabic = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body-ar",
  display: "swap",
});

const specialUi = Inter({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-special-en",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANAN Gym",
  description: "ANAN Gym design system foundation",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-theme="dark"
      className={`${displayEnglish.variable} ${bodyEnglish.variable} ${labelsEnglish.variable} ${displayArabic.variable} ${bodyArabic.variable} ${specialUi.variable}`}
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider>
            <Navbar />
            {children}
            <RouteGlobalCTA><GlobalCTA locale={locale} /></RouteGlobalCTA>
            <SiteFooter locale={locale} />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
