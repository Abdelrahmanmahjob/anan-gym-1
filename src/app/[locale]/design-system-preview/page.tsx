import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/design-system/button";
import { Logo } from "@/components/design-system/logo";
import { Marquee } from "@/components/design-system/marquee";
import { NavigationItem } from "@/components/design-system/nav-item";
import { SocialButton } from "@/components/design-system/social-button";
import { WhatsAppButton } from "@/components/design-system/whatsapp-button";
import { DesignSystemPreviewControls } from "@/components/dev/design-system-preview-controls";
import type { AppLocale } from "@/i18n/routing";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "C1 Design System QA · ANAN Gym",
  robots: { index: false, follow: false },
};

const colorTokens = [
  ["bg/base", "--bg-base"],
  ["bg/surface", "--bg-surface"],
  ["bg/elevated", "--bg-elevated"],
  ["bg/inverse", "--bg-inverse"],
  ["text/primary", "--text-primary"],
  ["text/secondary", "--text-secondary"],
  ["text/muted", "--text-muted"],
  ["accent/lime", "--accent-lime"],
  ["accent/text", "--accent-text"],
  ["accent/blue", "--accent-blue"],
  ["accent/royal", "--accent-royal"],
  ["border/subtle", "--border-subtle"],
  ["border/strong", "--border-strong"],
] as const;

const uiLabels = {
  en: {
    title: "MOTION THEORY",
    intro: "Training built around how you move.",
    body: "Classes, coaches and a plan that fits your week.",
    label: "EST. 2026 · RIYADH",
    button: "Join now",
    nav: ["الكلاسات", "المدربون", "الباقات"],
    assetNote: "Official vector artwork is not in the repository; icon slots are intentionally empty.",
  },
  ar: {
    title: "تحرّك",
    intro: "الحركة هي جوهرنا",
    body: "الحركة هي جوهرنا",
    label: "الحركة هي جوهرنا",
    button: "Join now",
    nav: ["الكلاسات", "المدربون", "الباقات"],
    assetNote: "الأيقونات الرسمية غير موجودة في المشروع؛ تركنا أماكنها فارغة عمدًا.",
  },
} satisfies Record<AppLocale, {
  title: string;
  intro: string;
  body: string;
  label: string;
  button: string;
  nav: string[];
  assetNote: string;
}>;

type PreviewPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function DesignSystemPreview({ params }: PreviewPageProps) {
  if (process.env.NODE_ENV !== "development") notFound();

  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  const copy = uiLabels[locale];
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <main className={styles.preview} data-qa-preview="c1-design-system">
      <div className={styles.inner}>
        <div className={styles.previewNotice}>
          <span>Development only</span>
          <span>Temporary C1 visual QA · not linked from site navigation</span>
        </div>
        <DesignSystemPreviewControls locale={locale} />

        <header className={styles.header}>
          <p className={styles.eyebrow}>CONCEPT 01 · DESIGN SYSTEM</p>
          <h1 className={styles.display} data-preview-display>
            {copy.title}
          </h1>
          <p className={styles.intro} data-preview-body>
            {copy.intro}
          </p>
          <p className={styles.bodyCopy}>{copy.body}</p>
          <p className={styles.label}>{copy.label}</p>
          <Logo className={styles.logoSlot} />
          <p className={styles.assetNote}>{copy.assetNote}</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>BUTTONS · LTR / RTL</h2>
          {(["ltr", "rtl"] as const).map((buttonDirection) => (
            <div className={styles.buttonRow} dir={buttonDirection} key={buttonDirection}>
              <span className={styles.variantLabel}>{buttonDirection.toUpperCase()}</span>
              <Button direction={buttonDirection} label={copy.button} variant="primary" />
              <Button direction={buttonDirection} label={copy.button} variant="outline" />
              <Button direction={buttonDirection} label={copy.button} variant="inverse" />
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>NAVIGATION ITEM STATES</h2>
          <nav aria-label="C1 navigation item state examples" className={styles.navExamples} dir={direction}>
            <NavigationItem href="#default" label={copy.nav[0]} state="default" />
            <NavigationItem href="#hover" label={copy.nav[1]} state="hover" />
            <NavigationItem href="#active" label={copy.nav[2]} state="active" />
          </nav>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>SOCIAL · CONTACT · LOGO SLOTS</h2>
          <div className={styles.assetComponents}>
            {(["instagram", "x", "tiktok", "youtube"] as const).map((platform) => (
              <SocialButton
                href="#social"
                icon={<span className={styles.emptyIconSlot} />}
                key={platform}
                label={platform}
                platform={platform}
              />
            ))}
            <WhatsAppButton href="#whatsapp" icon={<span className={styles.emptyIconSlot} />} />
          </div>
          <p className={styles.assetNote}>{copy.assetNote}</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>COLOR TOKENS · CURRENT THEME</h2>
          <div className={styles.colorGrid}>
            {colorTokens.map(([name, token]) => (
              <div className={styles.colorSample} key={token}>
                <div className={styles.swatch} style={{ backgroundColor: `var(${token})` }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className={styles.surfaceRow}>
            <div className={styles.surfaceBase}>bg/base</div>
            <div className={styles.surfaceLevel}>bg/surface</div>
            <div className={styles.surfaceElevated}>bg/elevated</div>
            <div className={styles.surfaceInverse}>bg/inverse</div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>BORDERS · RADIUS · LAYOUT VALUES</h2>
          <div className={styles.shapeRow}>
            <div className={styles.shapeSample} style={{ borderRadius: "var(--radius-sm)" }}>radius/sm · 8</div>
            <div className={styles.shapeSample} style={{ borderRadius: "var(--radius-md)" }}>radius/md · 16</div>
            <div className={styles.shapeSample} style={{ borderRadius: "var(--radius-lg)" }}>radius/lg · 28</div>
            <div className={styles.pillSample}>radius/pill · 999</div>
          </div>
          <p className={styles.bodyCopy}>space/section · 140px　 /　 space/gutter · 80px</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>C1 MARQUEE · {locale.toUpperCase()}</h2>
          <Marquee locale={locale} />
        </section>

        <footer className={styles.footer}>
          <span>Temporary QA route. No website page or composed navbar is included.</span>
          <span>Inspect actual component files and Figma references before approval.</span>
        </footer>
      </div>
    </main>
  );
}
