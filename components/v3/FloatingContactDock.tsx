"use client";

import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";
import {
  V3_CONTACTS,
  V3_HOME_COPY,
  buildWhatsAppHref,
} from "@/data/v3/siteMapConfig";
import { useV3Theme } from "./V3ThemeProvider";

export interface FloatingContactDockProps {
  whatsappTask?: string;
}

export function FloatingContactDock({
  whatsappTask = "Консультация по задаче для бизнеса",
}: FloatingContactDockProps) {
  const { lang } = useV3Theme();
  const copy = V3_HOME_COPY;
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintDone, setHintDone] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);

  // Sync with header navigation menu state
  useEffect(() => {
    const onMenuToggle = (e: Event) => {
      const ce = e as CustomEvent<{ isOpen?: boolean }>;
      const open = Boolean(ce.detail?.isOpen);
      setIsMenuOpen(open);
      if (open) setIsOpen(false);
    };
    window.addEventListener("v3-menu-toggle", onMenuToggle);
    return () => window.removeEventListener("v3-menu-toggle", onMenuToggle);
  }, []);

  // Show gentle hint after 14s and fold it after 6s
  useEffect(() => {
    if (hintDone || isOpen || isMenuOpen) {
      setShowHint(false);
      return;
    }

    let hideTimer: number | null = null;
    const showTimer = window.setTimeout(() => {
      setShowHint(true);
      hideTimer = window.setTimeout(() => {
        setShowHint(false);
        setHintDone(true);
      }, 6000);
    }, 14_000);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimer !== null) window.clearTimeout(hideTimer);
    };
  }, [hintDone, isOpen, isMenuOpen]);

  // Close popover on outside click or Escape
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const isHintVisible = showHint && !isOpen && !isMenuOpen;
  const isPopoverVisible = isOpen && !isMenuOpen;

  return (
    <div
      ref={dockRef}
      data-testid="v3-contact-dock"
      aria-hidden={isMenuOpen}
      className={`fixed right-2.5 bottom-2.5 z-40 flex flex-col items-end transition-opacity duration-200 sm:right-5 sm:bottom-5 ${
        isMenuOpen
          ? "pointer-events-none invisible opacity-0"
          : "pointer-events-auto visible opacity-100"
      }`}
    >
      {/* Timed soft prompt */}
      <div
        aria-live="polite"
        className={`absolute right-0 bottom-[52px] transition-all duration-300 sm:bottom-[66px] ${
          isHintVisible
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible translate-y-1.5 opacity-0"
        }`}
      >
        <div className="v3-glass-strong flex items-center gap-2 rounded-full py-2 pr-2.5 pl-4 text-xs font-semibold whitespace-nowrap text-[var(--v3-text)]">
          <button
            type="button"
            tabIndex={isHintVisible ? 0 : -1}
            onClick={() => {
              setShowHint(false);
              setHintDone(true);
              setIsOpen(true);
            }}
            className="v3-focus-ring cursor-pointer rounded-full px-0.5 transition-colors hover:text-[var(--v3-accent-gold)]"
          >
            {copy.floatingHint[lang]}
          </button>
          <button
            type="button"
            tabIndex={isHintVisible ? 0 : -1}
            aria-label={copy.menuClose[lang]}
            onClick={() => {
              setShowHint(false);
              setHintDone(true);
            }}
            className="v3-focus-ring flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[var(--v3-text-muted)] transition-colors hover:bg-[var(--v3-pill-bg)] hover:text-[var(--v3-text)]"
          >
            <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Contact popover */}
      <div
        role="dialog"
        aria-label={copy.floatingTitle[lang]}
        aria-hidden={!isPopoverVisible}
        className={`v3-glass-strong absolute right-0 bottom-[54px] flex w-[256px] max-w-[calc(100vw-32px)] flex-col gap-2 rounded-[24px] p-3.5 transition-all duration-200 sm:bottom-[68px] ${
          isPopoverVisible
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible translate-y-2 scale-95 opacity-0"
        }`}
      >
        <span className="px-1.5 text-[11px] font-semibold tracking-[0.12em] text-[var(--v3-text-muted)] uppercase">
          {copy.floatingTitle[lang]}
        </span>

        <a
          href={buildWhatsAppHref(whatsappTask)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isPopoverVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          className="v3-focus-ring v3-btn-tactile group flex items-center justify-between gap-2 rounded-2xl bg-[#25D366]/14 px-3.5 py-2.5 text-xs font-semibold text-[var(--v3-text)] hover:bg-[#25D366] hover:text-white"
        >
          <span className="flex items-center gap-2">
            <MessageCircle
              className="h-4 w-4 shrink-0 text-[#25D366] transition-colors group-hover:text-white"
              aria-hidden="true"
            />
            <span>{copy.floatingWhatsapp}</span>
          </span>
          <span className="text-[11px] font-medium whitespace-nowrap opacity-75 tabular-nums">
            {V3_CONTACTS.phoneDisplay}
          </span>
        </a>

        <a
          href={V3_CONTACTS.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isPopoverVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          className="v3-focus-ring v3-btn-tactile group flex items-center gap-2 rounded-2xl bg-[#229ED9]/12 px-3.5 py-2.5 text-xs font-semibold text-[var(--v3-text)] hover:bg-[#229ED9] hover:text-white"
        >
          <Send
            className="h-4 w-4 shrink-0 text-[#229ED9] transition-colors group-hover:text-white"
            aria-hidden="true"
          />
          <span>{copy.floatingTelegram}</span>
        </a>

        <a
          href={V3_CONTACTS.phoneHref}
          tabIndex={isPopoverVisible ? 0 : -1}
          onClick={() => setIsOpen(false)}
          className="v3-focus-ring v3-btn-tactile group flex items-center justify-between gap-2 rounded-2xl bg-[var(--v3-pill-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-accent-terracotta)] hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Phone
              className="h-4 w-4 shrink-0 text-[var(--v3-accent-terracotta)] transition-colors group-hover:text-white"
              aria-hidden="true"
            />
            <span>{copy.floatingCall[lang]}</span>
          </span>
          <span className="text-[11px] font-medium whitespace-nowrap opacity-75 tabular-nums">
            {V3_CONTACTS.phoneDisplay}
          </span>
        </a>
      </div>

      {/* Tactile Glass Trigger */}
      <button
        type="button"
        tabIndex={isMenuOpen ? -1 : 0}
        aria-label={copy.floatingTitle[lang]}
        aria-expanded={isOpen}
        onClick={() => {
          setShowHint(false);
          setHintDone(true);
          setIsOpen((prev) => !prev);
        }}
        className="v3-glass-strong v3-focus-ring v3-btn-tactile flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--v3-text)] hover:scale-[1.04] sm:h-14 sm:w-14"
      >
        {isOpen ? (
          <X className="h-5 w-5 shrink-0" aria-hidden="true" />
        ) : (
          <MessageCircle
            className="h-5 w-5 shrink-0 text-[var(--v3-accent-terracotta)]"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}
