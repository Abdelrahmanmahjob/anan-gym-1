import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { AppLocale } from "@/i18n/routing";
import { Logo } from "@/components/design-system/logo";
import { BackToTopButton } from "./back-to-top-button";
import styles from "./site-footer.module.css";

const brandMark = "/brand/anan-gym-mark.svg";

const social = [
  { id: "x", en: "X", ar: "إكس", image: "/images/shared/footer/tiktok.svg" },
  { id: "tiktok", en: "TikTok", ar: "تيك توك", image: "/images/shared/footer/instagram.svg" },
  { id: "youtube", en: "YouTube", ar: "يوتيوب", image: "/images/shared/footer/youtube.svg" },
] as const;

const paymentMethods = [
  { id: "mada", image: "/images/shared/footer/payment-mada.svg" },
  { id: "visa", image: "/images/shared/footer/payment-visa.svg" },
  { id: "mastercard", image: "/images/shared/footer/payment-mastercard.svg" },
  { id: "apple-pay", image: "/images/shared/footer/payment-apple-pay.svg" },
] as const;

const exploreLinks = [
  { href: "/about", en: "Our Story", ar: "قصتنا" },
  { href: "/services", en: "Our Services", ar: "خدماتنا" },
  { href: "/blog", en: "Our Blogs", ar: "مدونتنا" },
  { href: "/trainers", en: "Meet the Team", ar: "تعرف على الفريق" },
  { href: "/plans", en: "Membership Plans", ar: "خطط العضوية" },
  { href: "/terms", en: "Terms & Conditions", ar: "الشروط والأحكام" },
  { href: "/privacy", en: "Privacy Policy", ar: "سياسة الخصوصية" },
] as const;

const copy = {
  en: {
    description: "A gym built around how you move. Riyadh.",
    visit: "VISIT",
    address: ["King Fahd Rd, Al Olaya", "Riyadh 12211", "Open daily 5 AM – 1 AM"],
    contact: "CONTACT",
    phone: "+966 11 234 5678",
    email: "hello@anansustainability.sa",
    whatsapp: "WhatsApp us",
    explore: "EXPLORE",
    copyright: "© 2026 Anan Sustainability. All rights reserved.",
    top: "Back to top",
  },
  ar: {
    description: "نادٍ مصمم حول طريقة حركتك. الرياض.",
    visit: "زورونا",
    address: ["طريق الملك فهد، العليا", "الرياض 12211", "يوميًا من 5 ص إلى 1 ص"],
    contact: "تواصل معنا",
    phone: "+966 11 234 5678",
    email: "hello@anansustainability.sa",
    whatsapp: "راسلنا على واتساب",
    explore: "استكشف",
    copyright: "© 2026 Anan Sustainability. جميع الحقوق محفوظة.",
    top: "العودة إلى الأعلى",
  },
} as const;

function hasPublicAsset(assetPath: string) {
  return existsSync(path.join(process.cwd(), "public", assetPath.slice(1)));
}

export function SiteFooter({ locale }: { locale: AppLocale }) {
  const isArabic = locale === "ar";
  const text = copy[locale];
  const hasLogo = hasPublicAsset(brandMark);
  const homePath = `/${locale}`;

  return (
    <footer aria-label={isArabic ? "تذييل الموقع" : "Site footer"} className={styles.footer} data-locale={locale} data-node-id={isArabic ? "34:487" : "28:90"} dir={isArabic ? "rtl" : "ltr"}>
      <div className={styles.mainRow}>
        <div className={styles.brandColumn}>
          <a aria-label={isArabic ? "الرئيسية" : "Home"} className={styles.brandLink} href={homePath}>
            <Logo className={styles.logo}>
              {hasLogo && <span aria-hidden="true" className={styles.logoMark} />}
              <span className={styles.wordmark}><span>ANAN</span><small>SUSTAINABILITY</small></span>
            </Logo>
          </a>
          <p className={styles.description}>{text.description}</p>
          <div aria-label={isArabic ? "حسابات التواصل الاجتماعي" : "Social media"} className={styles.socials} role="group">
            {social.map((item) => {
              const hasImage = hasPublicAsset(item.image);
              return (
                <span aria-label={isArabic ? item.ar : item.en} className={styles.socialButton} key={item.id} role="img">
                  {hasImage && <span aria-hidden="true" className={styles.socialIcon} style={{ maskImage: `url("${item.image}")`, WebkitMaskImage: `url("${item.image}")` }} />}
                </span>
              );
            })}
          </div>
        </div>

        <div className={styles.column}>
          <h2>{text.visit}</h2>
          <address>
            {text.address.map((line, index) => <span key={line}>{index === 0 ? `${line}${isArabic ? "" : ","}` : line}</span>)}
          </address>
        </div>

        <div className={styles.column}>
          <h2>{text.contact}</h2>
          <address className={styles.contactDetails}>
            <a href="tel:+966112345678">{text.phone}</a>
            <a href="mailto:hello@anansustainability.sa">{text.email}</a>
            <span>{text.whatsapp}</span>
          </address>
        </div>

        <nav aria-label={isArabic ? "استكشف" : "Explore"} className={`${styles.column} ${styles.explore}`}>
          <h2>{text.explore}</h2>
          {exploreLinks.map((link) => <a href={`${homePath}${link.href}`} key={link.href}>{link[locale]}</a>)}
        </nav>
      </div>

      <BackToTopButton className={styles.backToTop} label={text.top} />

      <div className={styles.bottomRow}>
        <p className={styles.copyright}>{text.copyright}</p>
        <div aria-label={isArabic ? "طرق الدفع" : "Payment methods"} className={styles.paymentMethods}>
          {paymentMethods.map((method) => {
            const hasImage = hasPublicAsset(method.image);
            return <span aria-label={method.id} className={styles.paymentBadge} key={method.id} role="img">{hasImage && <Image alt="" height={38} src={method.image} width={60} />}</span>;
          })}
        </div>
        <div className={styles.legalLinks}>
          {exploreLinks.slice(-2).map((link) => <a href={`${homePath}${link.href}`} key={link.href}>{link[locale]}</a>)}
        </div>
      </div>
    </footer>
  );
}
