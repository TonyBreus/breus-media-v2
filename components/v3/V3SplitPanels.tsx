"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  V3_HOME_COPY,
  V3_HOME_PANELS,
  resolveServiceLink,
  type V3PanelSubCard,
  type V3SplitPanelData,
} from "@/data/v3/siteMapConfig";
import { useV3Theme } from "./V3ThemeProvider";
import type { MascotGazeTarget } from "./DigitalCoreMascot";
import { KorobchonokModule } from "./KorobchonokModule";

type DesktopActiveSide = "center" | "left" | "right";

const HYSTERESIS_PX = 18;
const MOVE_DEBOUNCE_MS = 75;
const LEAVE_RESET_MS = 120;

export function V3SplitPanels() {
  const { lang } = useV3Theme();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLElement | null>(null);
  const rightPanelRef = useRef<HTMLElement | null>(null);

  const [desktopSide, setDesktopSide] = useState<DesktopActiveSide>("center");
  const [mobileGaze, setMobileGaze] = useState<"up" | "down">("up");
  const [isDesktop, setIsDesktop] = useState(false);

  const moveTimerRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mobile IntersectionObserver: switch DigitalCoreMascot gaze up/down based on panel visibility
  useEffect(() => {
    if (isDesktop) return;
    const topEl = leftPanelRef.current;
    const bottomEl = rightPanelRef.current;
    if (!topEl || !bottomEl) return;

    const ratios = { top: 0.5, bottom: 0.5 };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === topEl) ratios.top = entry.intersectionRatio;
          if (entry.target === bottomEl) ratios.bottom = entry.intersectionRatio;
        }
        setMobileGaze(ratios.bottom > ratios.top ? "down" : "up");
      },
      { threshold: [0.2, 0.5, 0.8] }
    );

    observer.observe(topEl);
    observer.observe(bottomEl);
    return () => observer.disconnect();
  }, [isDesktop]);

  useEffect(() => {
    return () => {
      if (moveTimerRef.current !== null) window.clearTimeout(moveTimerRef.current);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || e.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;

    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const delta = e.clientX - centerX;

    if (Math.abs(delta) <= HYSTERESIS_PX) return;

    const nextSide: DesktopActiveSide = delta < 0 ? "left" : "right";
    if (nextSide === desktopSide) return;

    if (moveTimerRef.current !== null) {
      window.clearTimeout(moveTimerRef.current);
    }

    moveTimerRef.current = window.setTimeout(() => {
      setDesktopSide(nextSide);
    }, MOVE_DEBOUNCE_MS);
  };

  const handlePointerLeave = () => {
    if (!isDesktop) return;
    if (moveTimerRef.current !== null) {
      window.clearTimeout(moveTimerRef.current);
      moveTimerRef.current = null;
    }
    leaveTimerRef.current = window.setTimeout(() => {
      setDesktopSide("center");
    }, LEAVE_RESET_MS);
  };

  const splitXValue =
    desktopSide === "left" ? "57%" : desktopSide === "right" ? "43%" : "50%";

  const mascotGaze: MascotGazeTarget = isDesktop
    ? desktopSide === "left"
      ? "left"
      : desktopSide === "right"
        ? "right"
        : "center"
    : mobileGaze;

  const renderSubCard = (card: V3PanelSubCard) => {
    const resolved = resolveServiceLink(card.nodeId, card.customWhatsappTask);
    const cardClass =
      "v3-focus-ring v3-card-interactive group flex min-h-[44px] flex-col items-stretch justify-between gap-1 rounded-xl bg-white/14 px-4 py-2.5 text-left text-[#F7F6F3] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-white/22 sm:min-h-0 sm:rounded-2xl sm:px-4 sm:py-3";

    const content = (
      <>
        <div className="flex min-w-0 items-start justify-between gap-2">
          <span className="truncate text-[14px] leading-snug font-semibold text-[#F7F6F3] sm:whitespace-normal">
            {card.title[lang]}
          </span>
          <ArrowUpRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F7F6F3] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
        <span className="mt-1 block text-[12px] leading-snug text-[#F7F6F3]/80">
          {card.subtitle[lang]}
        </span>
      </>
    );

    if (!resolved.isExternal) {
      return (
        <Link key={card.id} href={resolved.href} className={cardClass}>
          {content}
        </Link>
      );
    }

    return (
      <a
        key={card.id}
        href={resolved.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        {content}
      </a>
    );
  };

  const renderPanel = (
    panel: V3SplitPanelData,
    sideClass: string,
    panelRef: React.RefObject<HTMLElement | null>,
    gazeOnTap: "up" | "down",
    mobileMinHeightClass: string
  ) => {
    const microResolved = panel.microLink
      ? resolveServiceLink(
          panel.microLink.nodeId,
          panel.microLink.customWhatsappTask
        )
      : null;

    return (
      <section
        ref={panelRef}
        aria-label={panel.title[lang]}
        onPointerDown={() => {
          if (!isDesktop) setMobileGaze(gazeOnTap);
        }}
        onFocusCapture={() => {
          if (!isDesktop) setMobileGaze(gazeOnTap);
        }}
        className={`relative flex ${mobileMinHeightClass} flex-col justify-end overflow-hidden rounded-[24px] bg-[#111214] shadow-[var(--v3-glass-shadow)] lg:h-full lg:min-h-0 lg:rounded-[28px] ${sideClass}`}
      >
        <img
          src={panel.image}
          alt={panel.imageAlt[lang]}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111214]/92 via-[#111214]/45 to-[#111214]/10"
        />

        <div className="v3-on-photo relative z-10 flex flex-col justify-end p-5 sm:p-6 lg:p-8">
          <div className="flex flex-nowrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] leading-tight font-semibold tracking-[0.12em] text-[#F7F6F3]/75 uppercase">
                {panel.eyebrow[lang]}
              </p>
              <h2 className="mt-0.5 truncate text-[18px] leading-tight font-bold tracking-tight sm:mt-1 sm:text-[26px] lg:text-[28px]">
                {panel.title[lang]}
              </h2>
            </div>

            {panel.microLink && microResolved ? (
              microResolved.isExternal ? (
                <a
                  href={microResolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-focus-ring v3-btn-tactile inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--v3-cta-bg)] px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--v3-cta-bg-hover)]"
                >
                  {panel.microLink.label[lang]}
                </a>
              ) : (
                <Link
                  href={microResolved.href}
                  className="v3-focus-ring v3-btn-tactile inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--v3-cta-bg)] px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--v3-cta-bg-hover)]"
                >
                  {panel.microLink.label[lang]}
                </Link>
              )
            ) : null}
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:grid sm:grid-cols-3 sm:gap-3">
            {panel.cards.map(renderSubCard)}
          </div>
        </div>
      </section>
    );
  };

  const mascotAriaLabel =
    lang === "ru"
      ? "Коробчонок Breus Media"
      : "Korobchonok by Breus Media";

  return (
    <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-4 pt-[72px] pb-3 md:px-10 md:pt-[96px] lg:min-h-0 lg:pb-6">
      {/* Top Semantic Block */}
      <div className="shrink-0 pb-6 lg:pb-10">
        <p className="text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--v3-text-muted)] sm:text-[13px]">
          {V3_HOME_COPY.eyebrow[lang]}
        </p>
        <h1 className="mt-2 max-w-none text-[26px] leading-[1.15] font-bold tracking-[-0.025em] [text-wrap:balance] sm:text-[34px] lg:text-[44px] xl:text-[52px]">
          {V3_HOME_COPY.h1[lang]}
        </h1>
      </div>

      {/* Split Panels + Mascot on the Seam */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ "--split-x": splitXValue } as React.CSSProperties}
        className="v3-split-stage relative flex flex-1 flex-col gap-0 lg:min-h-0 lg:flex-row lg:justify-between lg:gap-4"
      >
        {renderPanel(
          V3_HOME_PANELS.production,
          "v3-split-panel-left",
          leftPanelRef,
          "up",
          "min-h-[300px] sm:min-h-[320px]"
        )}

        {/* Mobile seam slot between top and bottom panels */}
        <div className="mascot-seam-slot relative z-20 flex items-center justify-center py-3 lg:hidden">
          <KorobchonokModule
            gazeTarget={mascotGaze}
            ariaLabel={mascotAriaLabel}
          />
        </div>

        {/* Desktop seam anchor bound to var(--split-x) */}
        <div className="mascot-anchor hidden lg:flex lg:items-center lg:justify-center">
          <KorobchonokModule
            gazeTarget={mascotGaze}
            ariaLabel={mascotAriaLabel}
          />
        </div>

        {renderPanel(
          V3_HOME_PANELS.digital,
          "v3-split-panel-right",
          rightPanelRef,
          "down",
          "min-h-[300px] sm:min-h-[320px]"
        )}
      </div>
    </main>
  );
}
