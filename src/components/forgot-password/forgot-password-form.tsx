"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/design-system/button";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import shared from "@/components/login/login.module.css";
import styles from "./forgot-password.module.css";

const copy = {
  en: {
    instruction: "Enter the email address for your account and we will send a password reset link.",
    email: "Email", submit: "Send reset link", remember: "Remember it?", login: "Back to login",
    error: "Enter a valid email address.",
    status: "Password reset is not configured yet. Please contact the club team.",
  },
  ar: {
    instruction: "أدخل البريد الإلكتروني لحسابك وسنرسل رابط إعادة تعيين كلمة المرور.",
    email: "البريد الإلكتروني", submit: "إرسال الرابط", remember: "تذكرتها؟", login: "العودة لتسجيل الدخول",
    error: "أدخل بريدًا إلكترونيًا صحيحًا.",
    status: "لم يتم إعداد إعادة تعيين كلمة المرور بعد. يرجى التواصل مع فريق النادي.",
  },
} satisfies Record<AppLocale, Record<string, string>>;

export function ForgotPasswordForm({ locale, intro }: {
  locale: AppLocale;
  intro: { access: string; heading: string; description: string };
}) {
  const t = copy[locale];
  const email = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    if (!email.current?.value.trim() || !email.current.validity.valid) {
      setError(t.error);
      email.current?.focus();
      return;
    }
    setError("");
    setStatus(t.status);
  }

  return (
    <form className={`${shared.card} ${styles.card}`} noValidate onSubmit={submit}>
      <div className={shared.mobileIntro}>
        <p className={shared.eyebrow}>{intro.access}</p>
        <h2>{intro.heading}</h2><p>{intro.description}</p>
      </div>
      <h2 className={shared.cardTitle}>{intro.heading}</h2>
      <p className={styles.instruction}>{t.instruction}</p>
      <div className={shared.field}>
        <label htmlFor="reset-email">{t.email}</label>
        <input ref={email} id="reset-email" type="email" autoComplete="off" required
          aria-invalid={!!error} aria-describedby={error ? "reset-email-error" : undefined}
          onChange={() => { setError(""); setStatus(""); }} />
        {error && <p className={styles.error} id="reset-email-error" role="alert">{error}</p>}
      </div>
      <Button className={shared.submit} type="submit" label={t.submit}
        direction={locale === "ar" ? "rtl" : "ltr"} />
      <div className={shared.signup}><span>{t.remember}</span><Link href="/login">{t.login}</Link></div>
      <p className={shared.status} role="status">{status}</p>
    </form>
  );
}
