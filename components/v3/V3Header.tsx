"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, MessageCircle, Moon, Phone, Send, Sun, X } from "lucide-react";
import {
  getLocalizedPath,
  getRouteLocale,
  localizeInternalHref,
} from "@/data/v3/localeRoutes";
import {
  V3_CONTACTS,
  V3_HOME_COPY,
  V3_MENU_COLUMNS,
  buildWhatsAppHref,
  resolveServiceLink,
  type V3MenuEntry,
} from "@/data/v3/siteMapConfig";
import { useV3Theme } from "./V3ThemeProvider";
import { V3BrandBadge, V3MenuIllustration } from "./V3MenuIcons";

export interface V3HeaderProps {
  showDiscussButton?: boolean;
}

function formatTbilisiTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: V3_CONTACTS.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function V3Header({ showDiscussButton }: V3HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isInternalPage =
    showDiscussButton ?? (pathname !== "/v3-preview" && pathname?.startsWith("/v3"));

  const { theme, toggleTheme, lang, setLang } = useV3Theme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [tbilisiTime, setTbilisiTime] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Sync header language indicator with localized route pathnames without causing hydration mismatch
  useEffect(() => {
    const routeLocale = getRouteLocale(pathname);
    if (routeLocale) {
      setLang(routeLocale);
    }
  }, [pathname, setLang]);

  const handleLangSwitch = useCallback(
    (target: "ru" | "en") => {
      setLang(target);
      const targetPath = getLocalizedPath(pathname, target);
      if (targetPath && targetPath !== pathname) {
        router.push(targetPath);
      }
    },
    [pathname, router, setLang]
  );

  useEffect(() => {
    setTbilisiTime(formatTbilisiTime());
    const id = window.setInterval(() => {
      setTbilisiTime(formatTbilisiTime());
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    window.requestAnimationFrame(() => {
      menuToggleRef.current?.focus();
    });
  }, []);

  // Notify floating dock / legacy button when menu opens or closes
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("v3-menu-toggle", { detail: { isOpen: isMenuOpen } })
    );
  }, [isMenuOpen]);

  // Body scroll lock, Escape & focus trap while menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusables = (): HTMLElement[] => {
      const nodes: HTMLElement[] = [];
      if (menuToggleRef.current && !menuToggleRef.current.disabled) {
        nodes.push(menuToggleRef.current);
      }
      if (dialogRef.current) {
        nodes.push(
          ...Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        );
      }
      return nodes.filter((el) => el.getClientRects().length > 0);
    };

    // Move initial focus to first link in menu
    const focusTimer = window.setTimeout(() => {
      const firstLink = dialogRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getFocusables();
        if (focusables.length === 0) return;
        const active = document.activeElement as HTMLElement | null;
        const idx = active ? focusables.indexOf(active) : -1;

        e.preventDefault();
        if (!active || idx === -1) {
          (e.shiftKey ? focusables[focusables.length - 1] : focusables[0]).focus();
        } else {
          const nextIdx = e.shiftKey
            ? (idx - 1 + focusables.length) % focusables.length
            : (idx + 1) % focusables.length;
          focusables[nextIdx].focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, closeMenu]);

  const cityLabel = V3_CONTACTS.city[lang];
  const copy = V3_HOME_COPY;

  const handleDiscussClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const formEl =
      document.getElementById("contact-form") ??
      document.getElementById("order-form");
    if (formEl) {
      e.preventDefault();
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderMenuEntry = (entry: V3MenuEntry) => {
    const resolved = resolveServiceLink(entry.nodeId, undefined, lang);
    const label = entry.label[lang];
    const description = entry.description[lang];
    const linkClass =
      "v3-focus-ring group flex min-h-16 items-center gap-3 rounded-[var(--v3-radius-inner)] p-3 text-left transition-colors duration-150 hover:bg-[var(--v3-surface-1)]";

    const cardInner = (
      <>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--v3-surface-1)] text-[var(--v3-text)] transition-colors duration-150 group-hover:bg-[var(--v3-surface-raised)]">
          <V3MenuIllustration iconId={entry.iconId} className="h-7 w-7" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="text-[15px] leading-[1.3] font-semibold tracking-[-0.01em] text-[var(--v3-text)]">
              {label}
            </span>
            {entry.brandBadges?.map((badgeId) => (
              <V3BrandBadge key={badgeId} badgeId={badgeId} />
            ))}
          </span>
          <span className="mt-0.5 block text-[13px] leading-[1.4] text-[var(--v3-text-muted)]">
            {description}
          </span>
        </span>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-[180ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--v3-text)]"
          aria-hidden="true"
        />
      </>
    );

    if (!resolved.isExternal) {
      const href = localizeInternalHref(resolved.href, lang);
      return (
        <li key={entry.nodeId}>
          <Link
            href={href}
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className={linkClass}
          >
            {cardInner}
          </Link>
        </li>
      );
    }

    return (
      <li key={entry.nodeId}>
        <a
          href={resolved.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsMenuOpen(false)}
          tabIndex={isMenuOpen ? 0 : -1}
          className={linkClass}
        >
          {cardInner}
        </a>
      </li>
    );
  };

  const portfolioLink = resolveServiceLink("portfolio", undefined, lang);
  const aboutLink = resolveServiceLink("about", undefined, lang);

  return (
    <>
      <header
        data-scrolled={isScrolled || isMenuOpen}
        className="v3-header fixed inset-x-0 top-0 z-50 h-[52px] md:h-[68px]"
      >
        <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-10">
          {/* Left: Brand + 28px gap + Tbilisi clock (desktop) */}
          <div className="flex min-w-0 items-center gap-7">
            <Link
              href="/v3-preview"
              className="v3-focus-ring inline-flex h-10 items-center whitespace-nowrap rounded-full px-1 text-[14px] font-semibold tracking-[0.08em] text-[var(--v3-text)] transition-opacity duration-150 hover:opacity-70 sm:text-[15px] sm:tracking-[0.1em]"
            >
              {V3_CONTACTS.brand}
            </Link>

            <span className="hidden items-center gap-1.5 text-[13px] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] tabular-nums md:inline-flex">
              <span>{cityLabel}</span>
              <span aria-hidden="true" className="opacity-60">·</span>
              <time dateTime={tbilisiTime || undefined}>
                {tbilisiTime || "--:--"}
              </time>
            </span>
          </div>

          {/* Right: Discuss (internal pages only) + Theme (desktop) + RU|EN + Menu/Close */}
          <div className="flex items-center gap-1.5 md:gap-2">
            {isInternalPage ? (
              <a
                href="#contact-form"
                onClick={handleDiscussClick}
                className="v3-focus-ring v3-btn-tactile inline-flex h-10 items-center rounded-full bg-[var(--v3-header-cta-bg)] px-3 text-[13px] font-semibold tracking-[-0.005em] whitespace-nowrap text-[var(--v3-header-cta-text)] transition-colors duration-150 hover:bg-[var(--v3-header-cta-hover)] max-[359px]:hidden sm:px-4 sm:text-[14px]"
              >
                <span className="sm:hidden">{lang === "en" ? "Book" : "Заявка"}</span>
                <span className="hidden sm:inline">{copy.headerDiscuss[lang]}</span>
              </a>
            ) : null}

            {/* Tactile Theme Switcher (desktop header; moved to dialog top-row on mobile) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? copy.themeToDark[lang]
                  : copy.themeToLight[lang]
              }
              title={
                theme === "light"
                  ? copy.themeToDark[lang]
                  : copy.themeToLight[lang]
              }
              className="v3-focus-ring v3-btn-tactile hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--v3-surface-1)] text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)] md:inline-flex"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Sun
                  className="h-4 w-4 shrink-0 text-[var(--v3-text)]"
                  aria-hidden="true"
                />
              )}
            </button>

            {/* Single RU | EN Language Switcher */}
            <div
              role="group"
              aria-label={lang === "ru" ? "Выбор языка" : "Language"}
              className="inline-flex h-10 items-center rounded-full bg-[var(--v3-surface-1)] p-1"
            >
              <button
                type="button"
                onClick={() => handleLangSwitch("ru")}
                aria-pressed={lang === "ru"}
                className={`v3-focus-ring v3-btn-tactile inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-semibold tracking-[0.04em] sm:min-w-10 sm:px-2.5 ${
                  lang === "ru"
                    ? "bg-[var(--v3-header-cta-bg)] text-[var(--v3-header-cta-text)]"
                    : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                }`}
              >
                RU
              </button>
              <button
                type="button"
                onClick={() => handleLangSwitch("en")}
                aria-pressed={lang === "en"}
                className={`v3-focus-ring v3-btn-tactile inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-semibold tracking-[0.04em] sm:min-w-10 sm:px-2.5 ${
                  lang === "en"
                    ? "bg-[var(--v3-header-cta-bg)] text-[var(--v3-header-cta-text)]"
                    : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Menu / Close button in the exact same slot */}
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="v3-navigation-dialog"
              aria-label={
                isMenuOpen ? copy.menuClose[lang] : copy.menuOpen[lang]
              }
              className="v3-focus-ring v3-btn-tactile inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--v3-surface-1)] px-0 text-[14px] font-medium whitespace-nowrap text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)] md:w-auto md:px-4"
            >
              {isMenuOpen ? (
                <>
                  <span className="sr-only md:not-sr-only">{copy.menuClose[lang]}</span>
                  <X className="h-5 w-5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <Menu className="h-5 w-5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
                  <span className="sr-only md:not-sr-only">{copy.menuOpen[lang]}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2-Column Floating Glass Menu (100% SSR DOM, no prices inside) */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-200 ${
          isMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Outside click backdrop */}
        <div
          aria-hidden="true"
          onClick={closeMenu}
          style={{ backgroundColor: "var(--v3-scrim)" }}
          className="absolute inset-0 backdrop-blur-[8px]"
        />

        <div
          ref={dialogRef}
          id="v3-navigation-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={copy.menuOpen[lang]}
          className={`fixed inset-x-0 top-[52px] bottom-0 mx-auto overflow-y-auto overscroll-contain rounded-none bg-[var(--v3-bg)] px-5 pt-4 pb-[max(24px,env(safe-area-inset-bottom))] transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:inset-x-6 md:top-[76px] md:bottom-auto md:max-h-[calc(100dvh-100px)] md:max-w-[940px] md:rounded-[var(--v3-radius-media)] md:bg-[var(--v3-surface-raised)] md:p-7 md:shadow-[var(--v3-shadow-raised)] ${
            isMenuOpen ? "translate-y-0" : "-translate-y-1"
          }`}
        >
          {/* Mobile top-row: Tbilisi clock + Theme switcher */}
          <div className="mb-4 flex items-center justify-between md:hidden">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] tabular-nums">
              <span>{cityLabel}</span>
              <span aria-hidden="true" className="opacity-60">·</span>
              <time dateTime={tbilisiTime || undefined}>
                {tbilisiTime || "--:--"}
              </time>
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              tabIndex={isMenuOpen ? 0 : -1}
              aria-label={
                theme === "light"
                  ? copy.themeToDark[lang]
                  : copy.themeToLight[lang]
              }
              title={
                theme === "light"
                  ? copy.themeToDark[lang]
                  : copy.themeToLight[lang]
              }
              className="v3-focus-ring v3-btn-tactile inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--v3-surface-1)] text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)]"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Sun
                  className="h-4 w-4 shrink-0 text-[var(--v3-text)]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>

          <nav
            aria-label={lang === "ru" ? "Разделы сайта" : "Site sections"}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7"
          >
            <div>
              <p className="mb-3 px-1 text-[12px] font-semibold tracking-[0.06em] text-[var(--v3-text-muted)] uppercase">
                {V3_MENU_COLUMNS.production.heading[lang]}
              </p>
              <ul className="space-y-1">
                {V3_MENU_COLUMNS.production.items.map(renderMenuEntry)}
              </ul>
            </div>

            <div>
              <p className="mb-3 px-1 text-[12px] font-semibold tracking-[0.06em] text-[var(--v3-text-muted)] uppercase">
                {V3_MENU_COLUMNS.digital.heading[lang]}
              </p>
              <ul className="space-y-1">
                {V3_MENU_COLUMNS.digital.items.map(renderMenuEntry)}
              </ul>
            </div>
          </nav>

          {/* Bottom bar */}
          <div className="mt-6 flex flex-col gap-3 rounded-[var(--v3-radius-card)] bg-[var(--v3-surface-1)] p-4 md:mt-8 md:flex-row md:items-center md:justify-between md:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={portfolioLink.href}
                target={portfolioLink.isExternal ? "_blank" : undefined}
                rel={portfolioLink.isExternal ? "noopener noreferrer" : undefined}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring v3-btn-tactile inline-flex min-h-11 items-center rounded-full bg-[var(--v3-surface-raised)] px-4 text-[14px] font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)]"
              >
                {copy.menuFooterPortfolio[lang]}
              </a>
              <a
                href={aboutLink.href}
                target={aboutLink.isExternal ? "_blank" : undefined}
                rel={aboutLink.isExternal ? "noopener noreferrer" : undefined}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring v3-btn-tactile inline-flex min-h-11 items-center rounded-full bg-[var(--v3-surface-raised)] px-4 text-[14px] font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)]"
              >
                {copy.menuFooterAbout[lang]}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-semibold text-[var(--v3-text)]">
              <a
                href={V3_CONTACTS.phoneHref}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 whitespace-nowrap tabular-nums transition-opacity hover:opacity-75"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)]" aria-hidden="true" />
                <span>{V3_CONTACTS.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppHref(
                  lang === "en"
                    ? "Business project consultation"
                    : "Консультация по задаче для бизнеса",
                  lang
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 whitespace-nowrap transition-opacity hover:opacity-75"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={V3_CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 whitespace-nowrap transition-opacity hover:opacity-75"
              >
                <Send className="h-4 w-4 shrink-0 text-[#229ED9]" aria-hidden="true" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
