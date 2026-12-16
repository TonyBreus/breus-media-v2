"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import {
  getLocalizedPath,
  getRouteLocale,
  localizeInternalHref,
} from "@/data/v3/localeRoutes";
import { V3_CONTACTS, buildWhatsAppHref } from "@/data/v3/siteMapConfig";
import {
  HOME_DATA,
  HOME_UI_COPY,
  type HomeChildItem,
  type HomeDirectionItem,
  type HomeLocale,
} from "@/data/v3/homeData";
import { useV3Theme } from "./V3ThemeProvider";

export interface V3HeaderProps {
  showDiscussButton?: boolean;
}

interface ChildGroup {
  groupLabel: string | null;
  items: HomeChildItem[];
}

function groupChildren(
  children: HomeChildItem[],
  locale: HomeLocale
): ChildGroup[] {
  const groups: ChildGroup[] = [];
  for (const child of children) {
    const label = child.group ? child.group[locale] : null;
    const existing = groups.find((g) => g.groupLabel === label);
    if (existing) {
      existing.items.push(child);
    } else {
      groups.push({ groupLabel: label, items: [child] });
    }
  }
  return groups;
}

export function V3Header(_props: V3HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useV3Theme();
  const routeLocale = getRouteLocale(pathname);
  const locale: HomeLocale = routeLocale ?? lang;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const isHomePage =
    pathname === "/v3-preview" || pathname === "/v3-preview/en";
  const homeHref = localizeInternalHref("/v3-preview", locale);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const routeLocale = getRouteLocale(pathname);
    if (routeLocale) {
      setLang(routeLocale);
    }
  }, [pathname, setLang]);

  useEffect(() => {
    setIsMenuOpen(false);
    setExpandedItemId(null);
  }, [pathname]);

  const ruTargetPath = getLocalizedPath(pathname, "ru");
  const enTargetPath = getLocalizedPath(pathname, "en");

  const handleLangSwitch = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, target: HomeLocale) => {
      const targetPath = getLocalizedPath(pathname, target);
      if (!targetPath) {
        e.preventDefault();
        return;
      }
      setLang(target);
      if (targetPath === pathname) {
        e.preventDefault();
        return;
      }
      const suffix = `${window.location.search}${window.location.hash}`;
      if (suffix) {
        e.preventDefault();
        router.push(`${targetPath}${suffix}`);
      }
    },
    [pathname, router, setLang]
  );

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    window.requestAnimationFrame(() => {
      menuToggleRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("v3-menu-toggle", { detail: { isOpen: isMenuOpen } })
    );
  }, [isMenuOpen]);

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
      return nodes.filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
    };

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      firstFocusable?.focus();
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
          (e.shiftKey
            ? focusables[focusables.length - 1]
            : focusables[0]
          ).focus();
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

  const ui = HOME_UI_COPY;
  const productsHref = isHomePage ? "#products" : `${homeHref}#products`;
  const studioHref = isHomePage ? "#studio" : `${homeHref}#studio`;
  const contactHref = isHomePage ? "#contact" : `${homeHref}#contact`;

  const handleContactNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false);
    const targetEl =
      document.getElementById("contact") ??
      document.getElementById("contact-form");
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleAnchorNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setIsMenuOpen(false);
    if (isHomePage) {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const renderMenuEntry = (item: HomeDirectionItem) => {
    const label = item.menuTitle ? item.menuTitle[locale] : item.title[locale];
    const hasChildren = Boolean(item.children && item.children.length > 0);
    const isLive = item.status === "live" && Boolean(item.href);
    const isExpanded = expandedItemId === item.id;

    if (hasChildren) {
      const groups = groupChildren(item.children!, locale);
      return (
        <li
          key={item.id}
          className="border-b border-[color-mix(in_srgb,var(--v3-text)_8%,transparent)] last:border-b-0"
        >
          <button
            type="button"
            onClick={() =>
              setExpandedItemId((prev) => (prev === item.id ? null : item.id))
            }
            aria-expanded={isExpanded}
            aria-controls={`v3-menu-sub-${item.id}`}
            tabIndex={isMenuOpen ? 0 : -1}
            className="v3-focus-ring group flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-colors hover:text-[#C24E2A]"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              {isLive ? (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[#1D9A55]"
                />
              ) : null}
              <span className="text-[19px] leading-[1.25] font-bold tracking-[-0.015em] text-[var(--v3-text)] group-hover:text-[#C24E2A] md:text-[17px] md:font-semibold">
                {label}
              </span>
            </span>

            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 ${
                isExpanded ? "rotate-180 text-[var(--v3-text)]" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {/* 100% SSR accordion inside menu */}
          <div
            id={`v3-menu-sub-${item.id}`}
            data-open={isExpanded}
            inert={!isExpanded || undefined}
            className="v3-menu-accordion"
          >
            <div className="v3-menu-accordion-inner">
              <div className="mb-3 space-y-3 border-l border-[color-mix(in_srgb,var(--v3-text)_12%,transparent)] pl-4 pt-1">
                {groups.map((group, idx) => (
                  <div key={group.groupLabel ?? `g-${idx}`}>
                    {group.groupLabel ? (
                      <p className="mb-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--v3-text-muted)] uppercase">
                        {group.groupLabel}
                      </p>
                    ) : null}
                    <ul className="space-y-1">
                      {group.items.map((child) => {
                        const childLive =
                          child.status === "live" && Boolean(child.href);
                        const childHref = childLive
                          ? localizeInternalHref(child.href!, locale)
                          : buildWhatsAppHref(
                              child.whatsappTask[locale],
                              locale
                            );
                        const childClass =
                          "v3-focus-ring flex min-h-11 items-center justify-between gap-2 rounded-lg py-1.5 pr-1 text-[14.5px] font-medium text-[var(--v3-text)] transition-colors hover:text-[#C24E2A] md:text-[14px]";
                        const childContent = (
                          <>
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                  childLive ? "bg-[#1D9A55]" : "bg-[#9E9B93]"
                                }`}
                              />
                              <span className="truncate">
                                {child.title[locale]}
                              </span>
                            </span>
                            {childLive ? (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-[var(--v3-text-muted)]"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0 text-[var(--v3-text-muted)]"
                                aria-hidden="true"
                              />
                            )}
                          </>
                        );

                        return (
                          <li key={child.id}>
                            {childLive ? (
                              <Link
                                href={childHref}
                                onClick={() => setIsMenuOpen(false)}
                                tabIndex={isMenuOpen && isExpanded ? 0 : -1}
                                className={childClass}
                              >
                                {childContent}
                              </Link>
                            ) : (
                              <a
                                href={childHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsMenuOpen(false)}
                                tabIndex={isMenuOpen && isExpanded ? 0 : -1}
                                className={childClass}
                              >
                                {childContent}
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </li>
      );
    }

    const rowHref = isLive
      ? localizeInternalHref(item.href!, locale)
      : buildWhatsAppHref(item.whatsappTask[locale], locale);
    const rowClass =
      "v3-focus-ring group flex min-h-12 items-center justify-between gap-3 py-3 transition-colors hover:text-[#C24E2A]";
    const rowInner = (
      <>
        <span className="flex min-w-0 items-center gap-2.5">
          {isLive ? (
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#1D9A55]"
            />
          ) : null}
          <span className="text-[19px] leading-[1.25] font-bold tracking-[-0.015em] text-[var(--v3-text)] group-hover:text-[#C24E2A] md:text-[17px] md:font-semibold">
            {label}
          </span>
        </span>
        {isLive ? (
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[#C24E2A]"
            aria-hidden="true"
          />
        ) : (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-colors group-hover:text-[#C24E2A]"
            aria-hidden="true"
          />
        )}
      </>
    );

    return (
      <li
        key={item.id}
        className="border-b border-[color-mix(in_srgb,var(--v3-text)_8%,transparent)] last:border-b-0"
      >
        {isLive ? (
          <Link
            href={rowHref}
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className={rowClass}
          >
            {rowInner}
          </Link>
        ) : (
          <a
            href={rowHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className={rowClass}
          >
            {rowInner}
          </a>
        )}
      </li>
    );
  };

  return (
    <>
      <header
        data-scrolled={isScrolled || isMenuOpen}
        className="v3-header fixed inset-x-0 top-0 z-50 h-[52px] md:h-[68px]"
      >
        <div className="mx-auto flex h-full w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          {/* Left: Brand */}
          <Link
            href={homeHref}
            className="v3-focus-ring inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-1 text-[16px] font-bold tracking-[-0.02em] text-[var(--v3-text)] transition-opacity duration-150 hover:opacity-75 md:text-[17px]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-[2px] bg-[#C24E2A]"
            />
            <span>{ui.brand}</span>
          </Link>

          {/* Right: Desktop Nav + RU|EN + Menu */}
          <div className="flex items-center gap-2 md:gap-6">
            <nav
              aria-label={locale === "ru" ? "Навигация" : "Navigation"}
              className="hidden items-center gap-6 md:flex"
            >
              <Link
                href={productsHref}
                onClick={(e) => handleAnchorNavClick(e, "products")}
                className="v3-focus-ring inline-flex h-10 items-center rounded-full px-1 text-[14.5px] font-medium text-[var(--v3-text-muted)] transition-colors hover:text-[var(--v3-text)]"
              >
                {ui.nav.products[locale]}
              </Link>
              <Link
                href={studioHref}
                onClick={(e) => handleAnchorNavClick(e, "studio")}
                className="v3-focus-ring inline-flex h-10 items-center rounded-full px-1 text-[14.5px] font-medium text-[var(--v3-text-muted)] transition-colors hover:text-[var(--v3-text)]"
              >
                {ui.nav.studio[locale]}
              </Link>
              <Link
                href={contactHref}
                onClick={handleContactNavClick}
                className="v3-focus-ring inline-flex h-10 items-center rounded-full px-1 text-[14.5px] font-medium text-[var(--v3-text-muted)] transition-colors hover:text-[var(--v3-text)]"
              >
                {ui.nav.contact[locale]}
              </Link>
            </nav>

            <div className="flex items-center gap-1.5 md:gap-2.5">
              {/* RU | EN Switcher */}
              <div
                role="group"
                aria-label={locale === "ru" ? "Выбор языка" : "Language"}
                className="inline-flex h-9 items-center rounded-full bg-[var(--v3-surface-1)] p-0.5 md:h-10 md:p-1"
              >
                <Link
                  href={ruTargetPath ?? "/v3-preview"}
                  hrefLang="ru"
                  lang="ru"
                  aria-current={locale === "ru" ? "true" : undefined}
                  onClick={(e) => handleLangSwitch(e, "ru")}
                  className={`v3-focus-ring relative inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-semibold tracking-[0.04em] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 sm:min-w-9 sm:px-2.5 ${
                    locale === "ru"
                      ? "bg-[var(--v3-header-cta-bg)] text-[var(--v3-header-cta-text)]"
                      : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                  }`}
                >
                  RU
                </Link>
                <Link
                  href={enTargetPath ?? "/v3-preview/en"}
                  hrefLang="en"
                  lang="en"
                  aria-current={locale === "en" ? "true" : undefined}
                  onClick={(e) => handleLangSwitch(e, "en")}
                  className={`v3-focus-ring relative inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 text-[12px] font-semibold tracking-[0.04em] transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 sm:min-w-9 sm:px-2.5 ${
                    locale === "en"
                      ? "bg-[var(--v3-header-cta-bg)] text-[var(--v3-header-cta-text)]"
                      : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                  }`}
                >
                  EN
                </Link>
              </div>

              {/* Menu / Close button */}
              <button
                ref={menuToggleRef}
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-controls="v3-navigation-dialog"
                aria-label={
                  isMenuOpen
                    ? ui.nav.menuClose[locale]
                    : ui.nav.menuOpen[locale]
                }
                className="v3-focus-ring inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-surface-1)] px-3.5 text-[13.5px] font-semibold whitespace-nowrap text-[var(--v3-text)] transition-colors hover:bg-[var(--v3-surface-2)] md:h-10 md:px-4 md:text-[14px]"
              >
                {isMenuOpen ? (
                  <>
                    <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{ui.nav.menuClose[locale]}</span>
                  </>
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="flex flex-col gap-[4px]"
                    >
                      <span className="block h-[1.5px] w-3.5 rounded-full bg-current" />
                      <span className="block h-[1.5px] w-2.5 rounded-full bg-current" />
                    </span>
                    <span>{ui.nav.menuOpen[locale]}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Apple-style 2-column dropdown sheet (100% SSR DOM) */}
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
          className="absolute inset-0 bg-[#111214]/25 backdrop-blur-[4px]"
        />

        <div
          ref={dialogRef}
          id="v3-navigation-dialog"
          role="dialog"
          aria-modal="true"
          aria-label={ui.nav.menuOpen[locale]}
          className={`v3-apple-menu-panel fixed inset-x-0 top-[52px] bottom-0 overflow-y-auto overscroll-contain bg-[var(--v3-bg)] px-5 pt-5 pb-[max(24px,env(safe-area-inset-bottom))] transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:top-[68px] md:bottom-auto md:max-h-[calc(100dvh-84px)] md:bg-transparent md:px-0 md:pt-0 md:pb-0 ${
            isMenuOpen ? "translate-y-0" : "-translate-y-2"
          }`}
        >
          <div className="mx-auto w-full max-w-[1240px] md:px-6 md:py-8 lg:px-10">
            <nav
              aria-label={locale === "ru" ? "Разделы сайта" : "Site sections"}
              className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-12"
            >
              {HOME_DATA.chapters.map((chapter) => (
                <div key={chapter.id}>
                  <p className="mb-2 text-[12px] font-semibold tracking-[0.06em] text-[var(--v3-text-muted)] uppercase">
                    {chapter.title[locale]}
                  </p>
                  <ul>{chapter.items.map(renderMenuEntry)}</ul>
                </div>
              ))}
            </nav>

            {/* Desktop calm bottom row */}
            <div className="mt-7 hidden items-center justify-between border-t border-[color-mix(in_srgb,var(--v3-text)_10%,transparent)] pt-5 text-[14px] md:flex">
              <div className="flex items-center gap-3 font-medium text-[var(--v3-text-muted)]">
                <Link
                  href={studioHref}
                  onClick={(e) => handleAnchorNavClick(e, "studio")}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="v3-focus-ring rounded-full py-1 transition-colors hover:text-[var(--v3-text)]"
                >
                  {ui.nav.menuFooterStudio[locale]}
                </Link>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <Link
                  href={contactHref}
                  onClick={handleContactNavClick}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="v3-focus-ring rounded-full py-1 transition-colors hover:text-[var(--v3-text)]"
                >
                  {ui.nav.menuFooterContact[locale]}
                </Link>
              </div>

              <a
                href={V3_CONTACTS.phoneHref}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring rounded-full py-1 font-semibold tabular-nums text-[var(--v3-text)] transition-opacity hover:opacity-75"
              >
                {V3_CONTACTS.phoneDisplay}
              </a>
            </div>

            {/* Mobile 2x2 quick contact buttons */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 border-t border-[color-mix(in_srgb,var(--v3-text)_10%,transparent)] pt-5 md:hidden">
              <a
                href={V3_CONTACTS.emailHref}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--v3-surface-1)] px-3 text-[14px] font-semibold text-[var(--v3-text)]"
              >
                {ui.contact.email[locale]}
              </a>
              <a
                href={buildWhatsAppHref(ui.contact.waDefaultTask[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#C24E2A] px-3 text-[14px] font-semibold text-white"
              >
                {ui.contact.whatsapp[locale]}
              </a>
              <a
                href={V3_CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--v3-surface-1)] px-3 text-[14px] font-semibold text-[var(--v3-text)]"
              >
                {ui.contact.telegram[locale]}
              </a>
              <a
                href={V3_CONTACTS.phoneHref}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--v3-surface-1)] px-3 text-[14px] font-semibold text-[var(--v3-text)]"
              >
                {ui.contact.call[locale]}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
