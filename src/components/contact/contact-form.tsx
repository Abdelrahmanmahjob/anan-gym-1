"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/design-system/button";
import type { AppLocale } from "@/i18n/routing";
import styles from "./contact-section.module.css";

const copy = {
  en: {
    title: "SEND US A MESSAGE", name: "Name", email: "Email", phone: "Phone number",
    message: "Message", send: "Send message",
    nameError: "Enter at least 3 characters for your name.",
    emailError: "Enter a valid email address.",
    phoneError: "Enter a valid Saudi phone number, such as 05xxxxxxxx or +9665xxxxxxxx.",
    messageError: "Enter a message.",
    ready: "Your details are valid. Message delivery is not configured yet.",
  },
  ar: {
    title: "أرسل لنا رسالة", name: "الاسم", email: "البريد الإلكتروني", phone: "رقم الهاتف",
    message: "الرسالة", send: "إرسال الرسالة",
    nameError: "أدخل اسمًا من 3 أحرف على الأقل.",
    emailError: "أدخل بريدًا إلكترونيًا صحيحًا.",
    phoneError: "أدخل رقم هاتف سعوديًا صحيحًا، مثل 05xxxxxxxx أو +9665xxxxxxxx.",
    messageError: "أدخل نص الرسالة.",
    ready: "بياناتك صحيحة. لم يتم تفعيل إرسال الرسائل بعد.",
  },
} satisfies Record<AppLocale, Record<string, string>>;

type Field = "name" | "email" | "phone" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
const fields: Field[] = ["name", "email", "phone", "message"];

function latinDigits(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, (digit) =>
    String(digit.charCodeAt(0) - (digit >= "۰" ? 0x06f0 : 0x0660))
  );
}

function validSaudiPhone(value: string) {
  const phone = latinDigits(value.trim()).replace(/^(?:\+966|00966|966)/, "0");
  return /^0(?:5\d{8}|1[1-9]\d{7})$/.test(phone);
}

export function ContactForm({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [ready, setReady] = useState(false);
  const errors: Errors = {};
  if (Array.from(values.name.trim()).length < 3) errors.name = t.nameError;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t.emailError;
  if (!validSaudiPhone(values.phone)) errors.phone = t.phoneError;
  if (!values.message.trim()) errors.message = t.messageError;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    const firstError = fields.find((field) => errors[field]);
    if (firstError) {
      const control = formRef.current?.elements.namedItem(firstError);
      if (control instanceof HTMLElement) control.focus();
      setReady(false);
      return;
    }
    setReady(true);
  }

  return (
    <form ref={formRef} className={styles.form} onSubmit={submit} noValidate>
      <h3>{t.title}</h3>
      <div className={styles.fields}>
        {fields.map((field) => {
          const error = touched[field] ? errors[field] : undefined;
          const id = `contact-${field}`;
          const common = {
            id, name: field, value: values[field], required: true,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-error` : undefined,
            onBlur: () => setTouched((previous) => ({ ...previous, [field]: true })),
          };
          return (
            <div className={styles.field} key={field}>
              <label htmlFor={id}>{t[field]}</label>
              {field === "message" ? (
                <textarea {...common} rows={5} onChange={(event) => {
                  setValues((previous) => ({ ...previous, [field]: event.target.value }));
                  setReady(false);
                }} />
              ) : (
                <input
                  {...common}
                  type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                  autoComplete={field === "name" ? "name" : field === "email" ? "email" : "tel"}
                  dir={field === "phone" || field === "email" ? "ltr" : undefined}
                  inputMode={field === "phone" ? "tel" : field === "email" ? "email" : "text"}
                  onChange={(event) => {
                    let value = event.target.value;
                    if (field === "phone") {
                      value = latinDigits(value).replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
                    }
                    setValues((previous) => ({ ...previous, [field]: value }));
                    setReady(false);
                  }}
                />
              )}
              {error && <p id={`${id}-error`} className={styles.error}>{error}</p>}
            </div>
          );
        })}
      </div>
      <Button type="submit" label={t.send} direction={locale === "ar" ? "rtl" : "ltr"} className={styles.submit} />
      {ready && <p className={styles.status} role="status">{t.ready}</p>}
    </form>
  );
}
