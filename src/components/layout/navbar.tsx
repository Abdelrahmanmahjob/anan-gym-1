"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ChevronDown, Moon, Sun, X } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { useTheme } from "@/components/theme/theme-provider";
import { Logo } from "@/components/design-system/logo";
import { NavigationItem } from "@/components/design-system/nav-item";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./navbar.module.css";

type NavbarProps = {
  activeSection?: "classes" | "trainers" | "plans" | "app" | "faq";
  onLogin?: () => void;
};

const navItems = {
  en: [
    { key: "home", label: "Home" }, { key: "about", label: "About" },
    { key: "services", label: "Services" }, { key: "classes", label: "Classes" },
    { key: "trainers", label: "Trainers" }, { key: "contact", label: "Contact" },
  ],
  ar: [
    { key: "home", label: "الرئيسية" }, { key: "about", label: "من نحن" },
    { key: "services", label: "الخدمات" }, { key: "classes", label: "الحصص" },
    { key: "trainers", label: "المدربون" }, { key: "contact", label: "تواصل معنا" },
  ],
} as const;

type NavKey = (typeof navItems.en)[number]["key"];

function pageDestination(key: NavKey | "timetable", locale: AppLocale) {
  return "/" + locale + "/" + key;
}

export function Navbar({ onLogin }: NavbarProps) {
  const locale = useLocale() as AppLocale;
  const otherLocale: AppLocale = locale === "en" ? "ar" : "en";
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopClassesOpen, setDesktopClassesOpen] = useState(false);
  const [mobileClassesOpen, setMobileClassesOpen] = useState(false);
  const desktopClassesRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!desktopClassesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        desktopClassesRef.current?.querySelector("a")?.focus();
        setDesktopClassesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [desktopClassesOpen]);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isArabic = locale === "ar";
  const languageLabel = isArabic ? "English" : "عربي";
  const joinLabel = isArabic ? "اشترك الآن" : "Join now";
  const loginLabel = isArabic ? "تسجيل الدخول" : "Log in";
  useEffect(() => {
    if (!menuOpen) return;
    const menuTrigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); setMobileClassesOpen(false); }
      if (event.key === "Tab") {
        const menu = document.getElementById("c1-mobile-menu");
        const focusable = Array.from(
          document.querySelectorAll<HTMLElement>(
            `.${styles.menuOverlay}[data-open="true"] a[href], .${styles.menuOverlay}[data-open="true"] button:not([disabled])`,
          ),
        ).filter((element) => element.getClientRects().length > 0);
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

  const setMenuClosed = () => { setMenuOpen(false); setMobileClassesOpen(false); };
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
            href={pageDestination("home", locale)}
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
            {navItems[locale].map((item) => {
              if (item.key === "classes") return (
                <div className={styles.classesDisclosure} key={item.key} ref={desktopClassesRef}
                  onMouseEnter={() => setDesktopClassesOpen(true)}
                  onMouseLeave={() => {
                    if (!desktopClassesRef.current?.querySelector(":focus-visible")) setDesktopClassesOpen(false);
                  }}
                  onFocus={() => setDesktopClassesOpen(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setDesktopClassesOpen(false);
                  }}>
                  <a aria-controls="c1-desktop-classes" aria-expanded={desktopClassesOpen}
                    aria-current={pathname === "/classes" ? "page" : undefined}
                    data-state={pathname === "/classes" || pathname === "/timetable" ? "active" : "default"}
                    href={pageDestination("classes", locale)}
                    className={"c1-nav-item " + styles.navTrigger}>
                    <span className="c1-nav-item__label">{item.label}<ChevronDown aria-hidden="true" size={14} /></span>
                    <span aria-hidden="true" className="c1-nav-item__indicator" />
                  </a>
                  <div className={styles.classesDropdown} hidden={!desktopClassesOpen} id="c1-desktop-classes">
                    <a href={pageDestination("classes", locale)} aria-current={pathname === "/classes" ? "page" : undefined} onClick={() => setDesktopClassesOpen(false)}>{item.label}</a>
                    <a href={pageDestination("timetable", locale)} aria-current={pathname === "/timetable" ? "page" : undefined}>{isArabic ? "جدول الحصص" : "Timetable"}</a>
                  </div>
                </div>
              );
              const href = pageDestination(item.key, locale);
              return <NavigationItem href={href} key={item.key} label={item.label}
                state={pathname === "/" + item.key || (item.key === "home" && pathname === "/") ? "active" : "default"} />;
            })}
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
            <Link
              className={styles.loginButton}
              href="/login"
              onClick={onLogin}
            >
              {loginLabel}
            </Link>
            <Link className={`c1-button c1-button--primary ${styles.desktopCta}`} href="/register">
              {isArabic ? "ابدأ الآن" : "Get started"}
            </Link>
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
              {isArabic ? "EN" : "ع"}
            </LocaleLink>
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
            href={pageDestination("home", locale)}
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
            <ThemeButton theme={theme} onToggle={toggleTheme} className={styles.mobileTheme} />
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
          {navItems[locale].map((item, index) => {
            const number = <span aria-hidden="true" className={styles.menuNumber}>{"0" + (index + 1)}</span>;
            if (item.key === "classes") return (
              <div key={item.key}>
                <button aria-controls="c1-mobile-classes" aria-expanded={mobileClassesOpen}
                  className={styles.menuItem + " " + styles.mobileDisclosure}
                  data-active={pathname === "/classes" || pathname === "/timetable"}
                  onClick={() => setMobileClassesOpen(!mobileClassesOpen)} type="button">
                  {number}<span>{item.label}</span><ChevronDown aria-hidden="true" size={20} />
                </button>
                <div className={styles.mobileSubitems} hidden={!mobileClassesOpen} id="c1-mobile-classes">
                  <a href={pageDestination("classes", locale)} aria-current={pathname === "/classes" ? "page" : undefined} onClick={setMenuClosed}>{item.label}</a>
                  <a href={pageDestination("timetable", locale)} aria-current={pathname === "/timetable" ? "page" : undefined} onClick={setMenuClosed}>{isArabic ? "جدول الحصص" : "Timetable"}</a>
                </div>
              </div>
            );
            return (
              <a className={styles.menuItem} href={pageDestination(item.key, locale)} key={item.key}
                aria-current={pathname === "/" + item.key || (item.key === "home" && pathname === "/") ? "page" : undefined}
                onClick={setMenuClosed}>{number}<span>{item.label}</span></a>
            );
          })}
        </nav>

        <div className={styles.menuFooter}>
          <Link className={`c1-button c1-button--primary ${styles.menuCta}`}
            href="/register" onClick={setMenuClosed}>
            <span>{joinLabel}</span>
            <span className="c1-button__arrow" aria-hidden="true">{isArabic ? "←" : "→"}</span>
          </Link>
          <Link
            className={`c1-button c1-button--outline ${styles.menuLogin}`}
            href="/login"
            onClick={() => { setMenuClosed(); onLogin?.(); }}
          >
            {loginLabel}
          </Link>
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
  const locale = useLocale();
  const label = locale === "ar"
    ? (theme === "dark" ? "التبديل إلى المظهر الفاتح" : "التبديل إلى المظهر الداكن")
    : (theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  return (
    <button
      aria-label={label}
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
