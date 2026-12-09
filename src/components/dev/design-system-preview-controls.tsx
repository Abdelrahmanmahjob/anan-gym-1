"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme/theme-provider";
import type { AppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

type DesignSystemPreviewControlsProps = {
  locale: AppLocale;
};

type RuntimeDiagnostics = {
  lang: string;
  direction: string;
  theme: string;
  background: string;
  primaryText: string;
  displayFont: string;
  bodyFont: string;
  displayLoaded: boolean;
  bodyLoaded: boolean;
};

export function DesignSystemPreviewControls({
  locale,
}: DesignSystemPreviewControlsProps) {
  const { theme, setTheme } = useTheme();
  const [diagnostics, setDiagnostics] = useState<RuntimeDiagnostics | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const displaySample = document.querySelector<HTMLElement>("[data-preview-display]");
    const bodySample = document.querySelector<HTMLElement>("[data-preview-body]");
    if (!displaySample || !bodySample) return;

    const rootStyles = getComputedStyle(root);
    const displayStyles = getComputedStyle(displaySample);
    const bodyStyles = getComputedStyle(bodySample);
    const displayFamily = displayStyles.fontFamily.split(",")[0];
    const bodyFamily = bodyStyles.fontFamily.split(",")[0];
    const displayFont = `${displayStyles.fontStyle} ${displayStyles.fontWeight} 48px ${displayFamily}`;
    const bodyFont = `${bodyStyles.fontStyle} ${bodyStyles.fontWeight} 17px ${bodyFamily}`;

    void document.fonts.ready.then(() => {
      setDiagnostics({
        lang: root.lang,
        direction: root.dir,
        theme: root.dataset.theme ?? "unset",
        background: rootStyles.getPropertyValue("--bg-base").trim(),
        primaryText: rootStyles.getPropertyValue("--text-primary").trim(),
        displayFont: displayStyles.fontFamily,
        bodyFont: bodyStyles.fontFamily,
        displayLoaded: document.fonts.check(displayFont),
        bodyLoaded: document.fonts.check(bodyFont),
      });
    });
  }, [locale, theme]);

  return (
    <>
      <section aria-label="Temporary preview controls" className="ds-preview__controls">
        <div className="ds-preview__control-group">
          <span className="ds-preview__control-label">Theme</span>
          {(["light", "dark"] as const).map((option) => (
            <button
              aria-pressed={theme === option}
              className="ds-preview__control-button"
              key={option}
              onClick={() => setTheme(option)}
              type="button"
            >
              {option === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
        <div className="ds-preview__control-group">
          <span className="ds-preview__control-label">Language</span>
          <Link
            aria-current={locale === "en" ? "page" : undefined}
            className="ds-preview__control-link"
            href="/design-system-preview"
            locale="en"
          >
            EN
          </Link>
          <Link
            aria-current={locale === "ar" ? "page" : undefined}
            className="ds-preview__control-link"
            href="/design-system-preview"
            locale="ar"
          >
            AR
          </Link>
        </div>
      </section>
      <section aria-label="Live environment diagnostics" className="ds-preview__diagnostics">
        <strong>Runtime</strong>
        {diagnostics ? (
          <dl>
            <div><dt>HTML lang / dir</dt><dd>{diagnostics.lang} / {diagnostics.direction}</dd></div>
            <div><dt>Theme attribute</dt><dd>{diagnostics.theme}</dd></div>
            <div><dt>Computed base / primary</dt><dd>{diagnostics.background} / {diagnostics.primaryText}</dd></div>
            <div><dt>Display font loaded</dt><dd>{diagnostics.displayLoaded ? "Yes" : "No"}</dd></div>
            <div><dt>Body font loaded</dt><dd>{diagnostics.bodyLoaded ? "Yes" : "No"}</dd></div>
          </dl>
        ) : (
          <p>Reading computed styles and font faces…</p>
        )}
      </section>
    </>
  );
}
