import { notFound } from "next/navigation";
import { Marquee } from "@/components/design-system/marquee";
import { Plans } from "@/components/home/plans";
import { routing, type AppLocale } from "@/i18n/routing";
import styles from "./destination-page.module.css";

type Destination = "blog" | "plans" | "terms" | "privacy";

const copy = {
  blog: { en: { title: "Our Blogs", message: "No posts are available yet." }, ar: { title: "مدونتنا", message: "لا توجد مقالات متاحة بعد." } },
  plans: { en: { title: "Membership Plans" }, ar: { title: "خطط العضوية" } },
  terms: { en: { title: "Terms & Conditions", message: "The terms and conditions have not been published yet." }, ar: { title: "الشروط والأحكام", message: "لم تُنشر الشروط والأحكام بعد." } },
  privacy: { en: { title: "Privacy Policy", message: "The privacy policy has not been published yet." }, ar: { title: "سياسة الخصوصية", message: "لم تُنشر سياسة الخصوصية بعد." } },
} satisfies Record<Destination, Record<AppLocale, { title: string; message?: string }>>;

export async function DestinationPage({ params, destination }: {
  params: Promise<{ locale: string }>;
  destination: Destination;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) notFound();
  const appLocale = locale as AppLocale;
  const text: { title: string; message?: string } = copy[destination][appLocale];

  return <main id="main-content">
    <section className={styles.hero} dir={appLocale === "ar" ? "rtl" : "ltr"}>
      <div className={styles.heading}><h1>{text.title}</h1>{text.message && <p>{text.message}</p>}</div>
      <Marquee locale={appLocale} variant="about" />
    </section>
    {destination === "plans" && <Plans locale={appLocale} />}
  </main>;
}
