import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import { LoginForm } from "./login-form";
import styles from "./login.module.css";

const copy = {
  en: {
    eyebrow: "11 — LOGIN",
    title: ["MEMBER", "LOGIN."],
    home: "Home",
    current: "Login",
    breadcrumb: "Breadcrumb",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
    access: "• — MEMBER ACCESS",
    welcome: "WELCOME BACK",
    description:
      "Access your membership, classes, and account with Anan Sustainability.",
    back: "Back to home",
  },
  ar: {
    eyebrow: "11 — تسجيل الدخول",
    title: ["دخول", "الأعضاء."],
    home: "الرئيسية",
    current: "تسجيل الدخول",
    breadcrumb: "مسار التنقل",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
    access: "• — دخول الأعضاء",
    welcome: "أهلًا بعودتك",
    description: "ادخل إلى عضويتك وحصصك وحسابك مع Anan Sustainability.",
    back: "العودة للرئيسية",
  },
} satisfies Record<
  AppLocale,
  { title: string[] } & Record<string, string | string[]>
>;

export function LoginPage({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const arrow = locale === "ar" ? "→" : "←";
  return (
    <main id="main-content" dir={locale === "ar" ? "rtl" : "ltr"}>
      <section className={styles.hero}>
        <div className={styles.heroFrame}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.title}>
            <span className={styles.outline}>{t.title[0]}</span>
            <span className={styles.filled}>{t.title[1]}</span>
          </h1>
          <nav className={styles.breadcrumb} aria-label={t.breadcrumb}>
            <Link href="/home">{t.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.current}</span>
          </nav>
        </div>
        <Marquee locale={locale} variant="about" />
      </section>
      <section className={styles.formSection}>
        <div className={styles.formLayout}>
          <div className={styles.panel}>
            <Image
              src="/images/login/login-panel.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 1px, 40vw"
              className={styles.panelImage}
            />
            <div className={styles.panelIntro}>
              <p className={styles.eyebrow}>{t.access}</p>
              <h2>{t.welcome}</h2>
              <p>{t.description}</p>
              <Link href="/home" className={styles.backPill}>
                <span aria-hidden="true">{arrow}</span>
                {t.back}
              </Link>
            </div>
          </div>
          <LoginForm
            locale={locale}
            intro={{
              access: t.access,
              welcome: t.welcome,
              description: t.description,
            }}
          />
        </div>
        <Link href="/home" className={styles.backMobile}>
          <span aria-hidden="true">{arrow}</span>
          {t.back}
        </Link>
      </section>
    </main>
  );
}
