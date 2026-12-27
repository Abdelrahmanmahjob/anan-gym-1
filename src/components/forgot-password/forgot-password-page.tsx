import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { Marquee } from "@/components/design-system/marquee";
import shared from "@/components/login/login.module.css";
import styles from "./forgot-password.module.css";
import { ForgotPasswordForm } from "./forgot-password-form";

const copy = {
  en: {
    eyebrow: "13 — FORGOT PASSWORD",
    title: ["RESET", "PASSWORD."],
    home: "Home",
    current: "Forgot password",
    breadcrumb: "Breadcrumb",
    vertical: "EST. 2026 · RIYADH · ANAN SUSTAINABILITY",
    access: "• — MEMBER ACCESS",
    heading: "FORGOT PASSWORD",
    description:
      "Enter your email and we will send a link to choose a new password.",
    back: "Back to home",
  },
  ar: {
    eyebrow: "13 — نسيت كلمة المرور",
    title: ["إعادة تعيين", "كلمة المرور."],
    home: "الرئيسية",
    current: "نسيت كلمة المرور",
    breadcrumb: "مسار التنقل",
    vertical: "تأسس 2026 · الرياض · عنان للاستدامة",
    access: "• — دخول الأعضاء",
    heading: "نسيت كلمة المرور",
    description:
      "أدخل بريدك الإلكتروني وسنرسل لك رابطًا لاختيار كلمة مرور جديدة.",
    back: "العودة للرئيسية",
  },
} satisfies Record<
  AppLocale,
  { title: string[] } & Record<string, string | string[]>
>;

export function ForgotPasswordPage({ locale }: { locale: AppLocale }) {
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
          <div className={`${shared.panel} ${styles.panelPhoto}`}>
            <div className={shared.panelIntro}>
              <p className={shared.eyebrow}>{t.access}</p>
              <h2>{t.heading}</h2>
              <p>{t.description}</p>
              <Link href="/home" className={shared.backPill}>
                <span aria-hidden="true">{arrow}</span>
                {t.back}
              </Link>
            </div>
          </div>
          <ForgotPasswordForm
            locale={locale}
            intro={{
              access: t.access,
              heading: t.heading,
              description: t.description,
            }}
          />
        </div>
        <Link
          href="/home"
          className={`${shared.backMobile} ${styles.backMobile}`}
        >
          <span aria-hidden="true">{arrow}</span>
          {t.back}
        </Link>
      </section>
    </main>
  );
}
