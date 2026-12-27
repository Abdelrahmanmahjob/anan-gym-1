"use client";

import { useRef, useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/design-system/button";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import styles from "./login.module.css";

const copy = {
  en: {
    email: "Email", password: "Password", remember: "Remember me",
    forgot: "Forgot password?", submit: "Sign in", newMember: "New member?",
    register: "Create an account", show: "Show password", hide: "Hide password",
    emailError: "Enter a valid email address.", passwordError: "Enter your password.",
    unavailable: "Online sign-in is not configured yet. Please contact the club team.",
  },
  ar: {
    email: "البريد الإلكتروني", password: "كلمة المرور", remember: "تذكرني",
    forgot: "نسيت كلمة المرور؟", submit: "تسجيل الدخول", newMember: "عضو جديد؟",
    register: "إنشاء حساب", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
    emailError: "أدخل بريدًا إلكترونيًا صحيحًا.", passwordError: "أدخل كلمة المرور.",
    unavailable: "لم يتم إعداد تسجيل الدخول عبر الإنترنت بعد. يرجى التواصل مع فريق النادي.",
  },
} satisfies Record<AppLocale, Record<string, string>>;

export function LoginForm({ locale, intro }: {
  locale: AppLocale;
  intro: { access: string; welcome: string; description: string };
}) {
  const t = copy[locale];
  const email = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = {
      email: !email.current?.value.trim() || !email.current.validity.valid ? t.emailError : undefined,
      password: !password.current?.value ? t.passwordError : undefined,
    };
    setErrors(next);
    setStatus("");
    if (next.email) email.current?.focus();
    else if (next.password) password.current?.focus();
    else setStatus(t.unavailable);
  }

  return (
    <form className={styles.card} autoComplete="off" noValidate onSubmit={submit}>
      <div className={styles.mobileIntro}>
        <p className={styles.eyebrow}>{intro.access}</p>
        <h2>{intro.welcome}</h2>
        <p>{intro.description}</p>
      </div>
      <h2 className={styles.cardTitle}>{intro.welcome}</h2>
      <div className={styles.field}>
        <label htmlFor="login-email">{t.email}</label>
        <input ref={email} id="login-email" type="email" autoComplete="off" required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          onChange={() => { setErrors((e) => ({ ...e, email: undefined })); setStatus(""); }} />
        {errors.email && <p className={styles.error} id="login-email-error" role="alert">{errors.email}</p>}
      </div>
      <div className={styles.field}>
        <label htmlFor="login-password">{t.password}</label>
        <div className={styles.passwordWrap}>
          <input ref={password} id="login-password" type={visible ? "text" : "password"}
            autoComplete="off" required
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "login-password-error" : undefined}
            onChange={() => { setErrors((e) => ({ ...e, password: undefined })); setStatus(""); }} />
          <button type="button" className={styles.eye} aria-label={visible ? t.hide : t.show}
            aria-pressed={visible} onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <p className={styles.error} id="login-password-error" role="alert">{errors.password}</p>}
      </div>
      <div className={styles.options}>
        <label className={styles.remember}><input type="checkbox" defaultChecked />{t.remember}</label>
        <Link href="/forget-password">{t.forgot}</Link>
      </div>
      <Button className={styles.submit} type="submit" label={t.submit}
        direction={locale === "ar" ? "rtl" : "ltr"} />
      <div className={styles.signup}><span>{t.newMember}</span><Link href="/register">{t.register}</Link></div>
      <p className={styles.status} role="status">{status}</p>
    </form>
  );
}
