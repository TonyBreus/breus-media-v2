"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { localizeInternalHref } from "@/data/v3/localeRoutes";
import { buildWhatsAppHref } from "@/data/v3/siteMapConfig";
import {
  HOME_UI_COPY,
  type HomeChildItem,
  type HomeDirectionItem,
  type HomeLocale,
} from "@/data/v3/homeData";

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

export function V3HomeSheet({
  activeItemId,
  onClose,
  locale,
  items,
}: {
  activeItemId: string | null;
  onClose: () => void;
  locale: HomeLocale;
  items: HomeDirectionItem[];
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const isOpen = Boolean(activeItemId);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("v3-menu-toggle", { detail: { isOpen } })
    );
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getClientRects().length > 0);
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

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.requestAnimationFrame(() => {
        lastFocusedRef.current?.focus?.();
      });
    };
  }, [isOpen, onClose]);

  const activeItem = items.find((item) => item.id === activeItemId) ?? null;
  const ui = HOME_UI_COPY.sheet;

  return (
    <div
      id="v3-home-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby={activeItem ? `v3-sheet-title-${activeItem.id}` : undefined}
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-[opacity,visibility] duration-300 ${
        isOpen
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#111214]/35 backdrop-blur-[4px]"
      />

      {/* Panel: bottom sheet on mobile, right drawer on md+ */}
      <div
        ref={panelRef}
        className={`absolute inset-x-0 bottom-0 top-auto max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-[24px] bg-[#F7F6F3] px-5 pt-5 pb-[max(24px,env(safe-area-inset-bottom))] text-[#111214] shadow-[0_30px_80px_-20px_rgba(17,18,20,0.42)] transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:inset-y-3 md:right-3 md:left-auto md:max-h-none md:w-[min(520px,calc(100%-24px))] md:rounded-[24px] md:p-7 ${
          isOpen
            ? "translate-y-0 md:translate-x-0"
            : "translate-y-full md:translate-y-0 md:translate-x-[calc(100%+24px)]"
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {activeItem?.geo ? (
              <span className="inline-flex h-7 items-center rounded-full bg-[#EFEDE8] px-3 text-[12px] font-semibold text-[#111214]">
                {activeItem.geo[locale]}
              </span>
            ) : null}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label={ui.close[locale]}
            className="v3-focus-ring inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#111214]/12 bg-white text-[#111214] transition-colors hover:bg-[#111214] hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* All expandable items rendered in SSR DOM; only active one is visible */}
        {items.map((item) => {
          const isCurrent = item.id === activeItemId;
          const groups = item.children
            ? groupChildren(item.children, locale)
            : [];
          const headingText = item.sheetTitle
            ? item.sheetTitle[locale]
            : item.title[locale];

          return (
            <div
              key={item.id}
              className={isCurrent ? "block" : "hidden"}
              aria-hidden={!isCurrent}
            >
              <h2
                id={`v3-sheet-title-${item.id}`}
                className="text-[24px] leading-[1.15] font-bold tracking-[-0.025em] text-[#111214] md:text-[28px]"
              >
                {headingText}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#45474D]">
                {item.desc[locale]}
              </p>

              <div className="mt-6 space-y-5">
                {groups.map((group, idx) => (
                  <div
                    key={group.groupLabel ?? `group-${idx}`}
                    className="overflow-hidden rounded-[20px] border border-[#111214]/[0.07] bg-white"
                  >
                    {group.groupLabel ? (
                      <div className="border-b border-[#111214]/[0.08] px-4 py-3 text-[12px] font-semibold tracking-[0.06em] text-[#5C5F66] uppercase md:px-5">
                        {group.groupLabel}
                      </div>
                    ) : null}

                    <ul className="divide-y divide-[#111214]/[0.08]">
                      {group.items.map((child) => {
                        const isLive =
                          child.status === "live" && Boolean(child.href);
                        const localizedHref = isLive
                          ? localizeInternalHref(child.href!, locale)
                          : buildWhatsAppHref(
                              child.whatsappTask[locale],
                              locale
                            );
                        const rowCls =
                          "v3-focus-ring group flex min-h-14 items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F7F6F3] md:px-5";

                        const inner = (
                          <>
                            <span className="flex min-w-0 items-start gap-3">
                              <span
                                aria-hidden="true"
                                className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                                  isLive ? "bg-[#1D9A55]" : "bg-[#B8B6AF]"
                                }`}
                              />
                              <span className="min-w-0">
                                <span className="block text-[15px] font-semibold leading-[1.3] text-[#111214] group-hover:text-[#C24E2A]">
                                  {child.title[locale]}
                                </span>
                                {child.desc ? (
                                  <span className="mt-0.5 block text-[13px] leading-[1.4] text-[#5C5F66]">
                                    {child.desc[locale]}
                                  </span>
                                ) : null}
                              </span>
                            </span>

                            <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-[#5C5F66] group-hover:text-[#111214]">
                              {isLive ? (
                                <>
                                  <span className="hidden sm:inline">
                                    {ui.openPage[locale]}
                                  </span>
                                  <ArrowRight
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                </>
                              ) : (
                                <>
                                  <span>{ui.discussWa[locale]}</span>
                                  <ArrowUpRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                </>
                              )}
                            </span>
                          </>
                        );

                        return (
                          <li key={child.id}>
                            {isLive ? (
                              <Link
                                href={localizedHref}
                                onClick={onClose}
                                tabIndex={isOpen && isCurrent ? 0 : -1}
                                className={rowCls}
                              >
                                {inner}
                              </Link>
                            ) : (
                              <a
                                href={localizedHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={onClose}
                                tabIndex={isOpen && isCurrent ? 0 : -1}
                                className={rowCls}
                              >
                                {inner}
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
          );
        })}
      </div>
    </div>
  );
}
