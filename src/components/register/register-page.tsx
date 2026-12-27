import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import { RegisterForm } from "./register-form";
import shared from "@/components/login/login.module.css";
import styles from "./register.module.css";

const copy = {
  en: {
    eyebrow: "12 — REGISTER",
    title: ["JOIN", "US."],
    home: "Home",
    current: "Register",
    breadcrumb: "Breadcrumb",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
    access: "• — MEMBER ACCESS",
    welcome: "CREATE ACCOUNT",
    description: "Create a member account to train with Anan Sustainability.",
    back: "Back to home",
  },
  ar: {
    eyebrow: "12 — التسجيل",
    title: ["انضم", "إلينا."],
    home: "الرئيسية",
    current: "التسجيل",
    breadcrumb: "مسار التنقل",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
    access: "• — دخول الأعضاء",
    welcome: "إنشاء حساب",
    description: "أنشئ حساب عضوية وابدأ التدريب مع Anan Sustainability.",
    back: "العودة للرئيسية",
  },
} satisfies Record<
  AppLocale,
  { title: string[] } & Record<string, string | string[]>
>;

export function RegisterPage({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const arrow = locale === "ar" ? "→" : "←";
  return (
    <main id="main-content" dir={locale === "ar" ? "rtl" : "ltr"}>
      <section className={shared.hero}>
        <div className={shared.heroFrame}>
          <p className={shared.eyebrow}>{t.eyebrow}</p>
          <h1 className={shared.title}>
            <span className={shared.outline}>{t.title[0]}</span>
            <span className={shared.filled}>{t.title[1]}</span>
          </h1>
          <nav className={shared.breadcrumb} aria-label={t.breadcrumb}>
            <Link href="/home">{t.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.current}</span>
          </nav>
        </div>
        <Marquee locale={locale} variant="about" />
      </section>
      <section className={shared.formSection}>
        <div className={`${shared.formLayout} ${styles.layout}`}>
          <div className={shared.panel}>
            <Image
              src="/images/register/register-panel.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 1px, 40vw"
              className={shared.panelImage}
            />
            <div className={shared.panelIntro}>
              <p className={shared.eyebrow}>{t.access}</p>
              <h2>{t.welcome}</h2>
              <p>{t.description}</p>
              <Link href="/home" className={shared.backPill}>
                <span aria-hidden="true">{arrow}</span>
                {t.back}
              </Link>
            </div>
          </div>
          <RegisterForm
            locale={locale}
            intro={{
              access: t.access,
              welcome: t.welcome,
              description: t.description,
            }}
          />
        </div>
        <Link href="/home" className={shared.backMobile}>
          <span aria-hidden="true">{arrow}</span>
          {t.back}
        </Link>
      </section>
    </main>
  );
}
