"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "@/components/design-system/button";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import shared from "@/components/login/login.module.css";
import styles from "./register.module.css";

const copy = {
  en: {
    name: "Full name", phone: "Phone", email: "Email", password: "Password",
    confirm: "Confirm password", show: "Show password", hide: "Hide password",
    hint: "Use at least 8 characters with an uppercase letter, a lowercase letter, a number, and a special character.",
    agree: "I agree to the ", terms: "Terms & Conditions", and: " and ", privacy: "Privacy Policy",
    suffix: " of Anan Sustainability.", submit: "Create account",
    question: "Already have an account?", signIn: "Sign in",
    nameError: "Enter at least 3 characters for your name.",
    phoneError: "Enter a Saudi mobile number, such as 05XXXXXXXX.",
    emailError: "Enter a valid email address.",
    passwordError: "Your password must meet all the requirements above.",
    confirmError: "Passwords must match.", agreeError: "Please agree to the terms and privacy policy.",
    unavailable: "Account creation is not configured yet. Please contact the club team.",
  },
  ar: {
    name: "الاسم الكامل", phone: "الجوال", email: "البريد الإلكتروني", password: "كلمة المرور",
    confirm: "تأكيد كلمة المرور", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
    hint: "استخدم 8 أحرف على الأقل، مع حرف كبير وحرف صغير ورقم ورمز خاص.",
    agree: "أوافق على ", terms: "الشروط والأحكام", and: " و", privacy: "سياسة الخصوصية",
    suffix: " من Anan Sustainability.", submit: "إنشاء حساب",
    question: "لديك حساب بالفعل؟", signIn: "تسجيل الدخول",
    nameError: "أدخل اسمًا من 3 أحرف على الأقل.",
    phoneError: "أدخل رقم جوال سعوديًا مثل 05XXXXXXXX.",
    emailError: "أدخل بريدًا إلكترونيًا صحيحًا.",
    passwordError: "يجب أن تستوفي كلمة المرور جميع المتطلبات أعلاه.",
    confirmError: "يجب أن تتطابق كلمتا المرور.", agreeError: "يرجى الموافقة على الشروط وسياسة الخصوصية.",
    unavailable: "لم يتم إعداد إنشاء الحساب بعد. يرجى التواصل مع فريق النادي.",
  },
} satisfies Record<AppLocale, Record<string, string>>;

type Field = "name" | "phone" | "email" | "password" | "confirm";
type Values = Record<Field, string>;
const fields: Field[] = ["name", "phone", "email", "password", "confirm"];

function digitsOnly(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, (char) => String(char.charCodeAt(0) % 16))
    .replace(/\D/g, "").slice(0, 12);
}

export function RegisterForm({ locale, intro }: {
  locale: AppLocale;
  intro: { access: string; welcome: string; description: string };
}) {
  const t = copy[locale];
  const [values, setValues] = useState<Values>({ name: "", phone: "", email: "", password: "", confirm: "" });
  const [touched, setTouched] = useState<Partial<Record<Field | "agree", boolean>>>({});
  const [shown, setShown] = useState({ password: false, confirm: false });
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState("");
  const errors: Record<Field | "agree", string | undefined> = {
    name: values.name.trim().length < 3 ? t.nameError : undefined,
    phone: !/^(05\d{8}|9665\d{8})$/.test(values.phone) ? t.phoneError : undefined,
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) ? t.emailError : undefined,
    password: !(values.password.length >= 8 && /[A-Z]/.test(values.password) &&
      /[a-z]/.test(values.password) && /\d/.test(values.password) && /[^A-Za-z0-9\s]/.test(values.password))
      ? t.passwordError : undefined,
    confirm: !values.confirm || values.confirm !== values.password ? t.confirmError : undefined,
    agree: !agree ? t.agreeError : undefined,
  };
  const valid = Object.values(errors).every((error) => !error);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, phone: true, email: true, password: true, confirm: true, agree: true });
    if (valid) setStatus(t.unavailable);
  }

  function field(key: Field) {
    const passwordField = key === "password" || key === "confirm";
    const error = touched[key] ? errors[key] : undefined;
    const id = `register-${key}`;
    return (
      <div className={shared.field}>
        <label htmlFor={id}>{t[key]}</label>
        <div className={passwordField ? shared.passwordWrap : undefined}>
          <input id={id} type={passwordField ? (shown[key] ? "text" : "password") : key === "email" ? "email" : key === "phone" ? "tel" : "text"}
            inputMode={key === "phone" ? "numeric" : undefined}
            dir={key === "phone" || key === "email" ? "ltr" : undefined}
            autoComplete="off" required value={values[key]}
            aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}
            onBlur={() => setTouched((previous) => ({ ...previous, [key]: true }))}
            onChange={(event) => {
              const value = key === "phone" ? digitsOnly(event.target.value) : event.target.value;
              setValues((previous) => ({ ...previous, [key]: value }));
              setStatus("");
            }} />
          {passwordField && <button type="button" className={shared.eye}
            aria-label={shown[key] ? t.hide : t.show} aria-pressed={shown[key]}
            onClick={() => setShown((previous) => ({ ...previous, [key]: !previous[key] }))}>
            {shown[key] ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>}
        </div>
        {error && <p id={`${id}-error`} className={styles.error} role="alert">{error}</p>}
      </div>
    );
  }

  return (
    <form className={`${shared.card} ${styles.card}`} autoComplete="off" noValidate onSubmit={submit}>
      <div className={shared.mobileIntro}>
        <p className={shared.eyebrow}>{intro.access}</p>
        <h2>{intro.welcome}</h2><p>{intro.description}</p>
      </div>
      <h2 className={shared.cardTitle}>{intro.welcome}</h2>
      <div className={styles.row}>{field(fields[0])}{field(fields[1])}</div>
      {field("email")}
      <div className={styles.row}>{field("password")}{field("confirm")}</div>
      <div className={styles.hint}><LockKeyhole size={16} aria-hidden="true" /><span>{t.hint}</span></div>
      <div>
        <div className={styles.consent}>
          <input id="register-agree" type="checkbox" required checked={agree}
            aria-label={`${t.agree}${t.terms}${t.and}${t.privacy}${t.suffix}`}
            aria-invalid={!!(touched.agree && errors.agree)}
            aria-describedby={touched.agree && errors.agree ? "register-agree-error" : undefined}
            onBlur={() => setTouched((previous) => ({ ...previous, agree: true }))}
            onChange={(event) => { setAgree(event.target.checked); setStatus(""); }} />
          <span><label htmlFor="register-agree">{t.agree}</label>
            <Link href="/terms">{t.terms}</Link>{t.and}<Link href="/privacy">{t.privacy}</Link>{t.suffix}</span>
        </div>
        {touched.agree && errors.agree && <p id="register-agree-error" className={styles.error} role="alert">{errors.agree}</p>}
      </div>
      <Button className={shared.submit} type="submit" label={t.submit}
        direction={locale === "ar" ? "rtl" : "ltr"} disabled={!valid} />
      <div className={shared.signup}><span>{t.question}</span><Link href="/login">{t.signIn}</Link></div>
      <p className={shared.status} role="status">{status}</p>
    </form>
  );
}
