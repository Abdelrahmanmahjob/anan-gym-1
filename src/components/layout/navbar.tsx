"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Moon, Sun, UserRound, X } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { useTheme } from "@/components/theme/theme-provider";
import { Button } from "@/components/design-system/button";
import { Logo } from "@/components/design-system/logo";
import { NavigationItem } from "@/components/design-system/nav-item";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./navbar.module.css";

type NavbarProps = {
  activeSection?: "classes" | "trainers" | "plans" | "app" | "faq";
  onJoinNow?: () => void;
  onLogin?: () => void;
};

const navItems = {
  en: [
    { key: "classes", label: "Classes", href: "#classes" },
    { key: "trainers", label: "Trainers", href: "#trainers" },
    { key: "plans", label: "Plans", href: "#plans" },
    { key: "app", label: "App", href: "#app" },
    { key: "faq", label: "FAQ", href: "#faq" },
  ],
  ar: [
    { key: "classes", label: "الكلاسات", href: "#classes" },
    { key: "trainers", label: "المدربون", href: "#trainers" },
    { key: "plans", label: "الباقات", href: "#plans" },
    { key: "app", label: "التطبيق", href: "#app" },
    { key: "faq", label: "الأسئلة", href: "#faq" },
  ],
} as const;

const menuItems = {
  en: [{ label: "Services", href: "#about" }, ...navItems.en],
  ar: [{ label: "الخدمات", href: "#about" }, ...navItems.ar],
} as const;

export function Navbar({ activeSection, onJoinNow, onLogin }: NavbarProps) {
  const locale = useLocale() as AppLocale;
  const otherLocale: AppLocale = locale === "en" ? "ar" : "en";
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isArabic = locale === "ar";
  const languageLabel = isArabic ? "EN" : "عربي";
  const joinLabel = isArabic ? "اشترك الآن" : "Join now";
  const loginLabel = isArabic ? "دخول" : "Log in";
  useEffect(() => {
    if (!menuOpen) return;
    const menuTrigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Tab") {
        const menu = document.getElementById("c1-mobile-menu");
        const focusable = Array.from(
          document.querySelectorAll<HTMLElement>(
            `.${styles.menuOverlay}[data-open="true"] a[href], .${styles.menuOverlay}[data-open="true"] button:not([disabled])`,
          ),
        );
        const first = focusable[0];
        const last = focusable.at(-1);
        if (!menu?.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuTrigger?.focus();
    };
  }, [menuOpen]);

  const setMenuClosed = () => setMenuOpen(false);
  const openMenu = () => {
    setMenuOpen(true);
    // The browser restores focus to the clicked trigger after its click event.
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);
  };

  return (
    <>
      <header
        className={styles.header}
        data-node-id={isArabic ? "34:3" : "23:3"}
        id="top"
        aria-hidden={menuOpen}
      >
        <div className={styles.headerInner}>
          <a
            aria-label={isArabic ? "الرئيسية" : "Home"}
            className={styles.logoLink}
            href="#top"
          >
            <Logo className={styles.logo}>
              <Image
                alt=""
                className={styles.logoMark}
                height={48}
                src="/brand/anan-gym-mark.svg"
                unoptimized
                width={34}
              />
              <span className={styles.wordmark}>
                <span className={styles.wordmarkPrimary}>ANAN</span>
                <span className={styles.wordmarkSecondary}>SUSTAINABILITY</span>
              </span>
            </Logo>
          </a>

          <nav
            aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
            className={styles.desktopNav}
          >
            {navItems[locale].map((item) => (
              <NavigationItem
                href={item.href}
                key={item.key}
                label={item.label}
                state={activeSection === item.key ? "active" : "default"}
              />
            ))}
          </nav>

          <div className={styles.desktopActions}>
            <LocaleLink
              className={styles.desktopLocale}
              href={pathname}
              locale={otherLocale}
            >
              {languageLabel}
            </LocaleLink>
            <ThemeButton
              theme={theme}
              onToggle={toggleTheme}
              className={styles.desktopTheme}
            />
            <button
              className={styles.loginButton}
              onClick={onLogin}
              type="button"
            >
              {loginLabel}
            </button>
            <Button
              className={styles.desktopCta}
              direction={isArabic ? "rtl" : "ltr"}
              label={joinLabel}
              onClick={onJoinNow}
              showArrow={false}
              variant="primary"
            />
          </div>

          <div className={styles.mobileActions}>
            <LocaleLink
              aria-label={
                isArabic
                  ? "Switch language to English"
                  : "تغيير اللغة إلى العربية"
              }
              className={styles.mobileLocale}
              href={pathname}
              locale={otherLocale}
            >
              {languageLabel}
            </LocaleLink>
            <button
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              className={styles.mobileIconButton}
              onClick={toggleTheme}
              type="button"
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" size={20} strokeWidth={1.75} />
              ) : (
                <Moon aria-hidden="true" size={20} strokeWidth={1.75} />
              )}
            </button>
            <button
              aria-label={loginLabel}
              className={styles.mobileIconButton}
              onClick={onLogin}
              type="button"
            >
              <UserRound aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
            <button
              aria-expanded={menuOpen}
              aria-controls="c1-mobile-menu"
              aria-label={isArabic ? "فتح القائمة" : "Open menu"}
              className={styles.menuTrigger}
              onClick={openMenu}
              ref={menuButtonRef}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={styles.menuOverlay}
        data-open={menuOpen}
        inert={!menuOpen}
        id="c1-mobile-menu"
        role="dialog"
        aria-modal={menuOpen}
        aria-label={isArabic ? "قائمة الموقع" : "Site menu"}
      >
        <div className={styles.menuTop}>
          <a
            aria-label={isArabic ? "الرئيسية" : "Home"}
            href="#top"
            onClick={setMenuClosed}
          >
            <Logo className={styles.menuLogo}>
              <Image
                alt=""
                className={styles.logoMark}
                height={48}
                src="/brand/anan-gym-mark.svg"
                unoptimized
                width={34}
              />
              <span className={styles.wordmark}>
                <span className={styles.wordmarkPrimary}>ANAN</span>
                <span className={styles.wordmarkSecondary}>SUSTAINABILITY</span>
              </span>
            </Logo>
          </a>
          <div className={styles.menuTopActions}>
            <button
              aria-label={isArabic ? "إغلاق القائمة" : "Close menu"}
              className={styles.closeButton}
              autoFocus={menuOpen}
              key={menuOpen ? "menu-open" : "menu-closed"}
              onClick={setMenuClosed}
              ref={closeButtonRef}
              type="button"
            >
              <X aria-hidden="true" size={22} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <nav
          aria-label={isArabic ? "قائمة الموقع" : "Site menu"}
          className={styles.menuNav}
        >
          {menuItems[locale].map((item, index) => (
            <a
              className={styles.menuItem}
              href={item.href}
              key={item.href}
              onClick={setMenuClosed}
            >
              <span
                aria-hidden="true"
                className={styles.menuNumber}
              >{`0${index + 1}`}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className={styles.menuFooter}>
          <Button
            className={styles.menuCta}
            direction={isArabic ? "rtl" : "ltr"}
            label={joinLabel}
            onClick={onJoinNow}
            showArrow
            variant="primary"
          />
          <Button
            className={styles.menuLogin}
            direction={isArabic ? "rtl" : "ltr"}
            label={isArabic ? "تسجيل الدخول" : "Log in"}
            onClick={onLogin}
            showArrow={false}
            variant="outline"
          />
        </div>
      </div>
    </>
  );
}

function LocaleLink({
  children,
  className,
  href,
  locale,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link className={className} href={href} locale={locale} {...props}>
      {children}
    </Link>
  );
}

function ThemeButton({
  theme,
  onToggle,
  className,
}: {
  theme: "dark" | "light";
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      aria-label={
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      }
      className={className}
      onClick={onToggle}
      type="button"
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" size={20} strokeWidth={1.75} />
      ) : (
        <Moon aria-hidden="true" size={20} strokeWidth={1.75} />
      )}
    </button>
  );
}
