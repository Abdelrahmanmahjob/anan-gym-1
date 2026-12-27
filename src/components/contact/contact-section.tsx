import type { AppLocale } from "@/i18n/routing";
import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm } from "./contact-form";
import styles from "./contact-section.module.css";

const copy = {
  en: { eyebrow: "09 — GET IN TOUCH", first: "GET IN", second: "TOUCH.", email: "Email", phone: "Phone", address: "Address", location: "Startup Hub, Diriyah, Riyadh, Saudi Arabia" },
  ar: { eyebrow: "09 — تواصل معنا", first: "تواصل", second: "معنا.", email: "البريد الإلكتروني", phone: "الهاتف", address: "العنوان", location: "ستارت أب هب، الدرعية، الرياض، المملكة العربية السعودية" },
} satisfies Record<AppLocale, Record<string, string>>;

export function ContactSection({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const cards = [
    { label: t.email, value: "hello@anansustainability.sa", href: "mailto:hello@anansustainability.sa", icon: Mail, ltr: true },
    { label: t.phone, value: "+966 11 234 5678", href: "tel:+966112345678", icon: Phone, ltr: true },
    { label: t.address, value: t.location, icon: MapPin, ltr: false },
  ];
  return (
    <section className={styles.section} dir={locale === "ar" ? "rtl" : "ltr"} aria-labelledby="contact-title">
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 className={styles.title} id="contact-title"><span>{t.first}</span><span>{t.second}</span></h2>
          <div className={styles.contactCards}>
            {cards.map(({ label, value, href, icon: Icon, ltr }) => {
              const content = <><span className={styles.cardIcon}><Icon size={24} aria-hidden="true" /></span><span className={styles.cardText}><span className={styles.cardLabel}>{label}</span><span className={styles.cardValue} dir={ltr ? "ltr" : undefined}>{value}</span></span></>;
              return href ? <a className={styles.contactCard} key={label} href={href}>{content}</a> : <div className={styles.contactCard} key={label}>{content}</div>;
            })}
          </div>
        </div>
        <ContactForm locale={locale} />
      </div>
    </section>
  );
}
