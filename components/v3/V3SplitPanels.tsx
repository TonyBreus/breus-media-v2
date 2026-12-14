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
      "v3-focus-ring v3-card-interactive group flex min-h-[34px] items-center justify-between gap-2 rounded-xl bg-white/14 px-3 py-1.5 text-left text-[#FAF8F4] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-white/22 sm:min-h-0 sm:flex-col sm:items-stretch sm:justify-between sm:rounded-2xl sm:px-3.5 sm:py-3";

    const content = (
      <>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:flex-none sm:items-start">
          <span className="truncate text-[12px] leading-snug font-semibold text-[#FAF8F4] sm:whitespace-normal sm:text-[13px]">
            {card.title[lang]}
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 text-[#F2D27A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:mt-0.5"
            aria-hidden="true"
          />
        </div>
        <span className="mt-1 hidden text-[11px] leading-snug text-[#FAF8F4]/78 sm:block">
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
        className={`relative flex ${mobileMinHeightClass} flex-col justify-end overflow-hidden rounded-[22px] bg-[#15171C] shadow-[var(--v3-glass-shadow)] lg:h-full lg:min-h-0 lg:rounded-[28px] ${sideClass}`}
      >
        <img
          src={panel.image}
          alt={panel.imageAlt[lang]}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C0E13]/92 via-[#0C0E13]/42 to-[#0C0E13]/14"
        />

        <div className="v3-on-photo relative z-10 flex flex-col justify-end p-3 sm:p-5 lg:p-7">
          <div className="flex flex-nowrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] leading-tight font-semibold tracking-[0.14em] text-[#EAD7BE] uppercase sm:text-[11px]">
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
                  className="v3-focus-ring v3-btn-tactile inline-flex shrink-0 items-center rounded-full bg-white/14 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[#F2D27A] backdrop-blur-md hover:bg-white/22 sm:px-3 sm:py-1.5 sm:text-[12px]"
                >
                  {panel.microLink.label[lang]}
                </a>
              ) : (
                <Link
                  href={microResolved.href}
                  className="v3-focus-ring v3-btn-tactile inline-flex shrink-0 items-center rounded-full bg-white/14 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[#F2D27A] backdrop-blur-md hover:bg-white/22 sm:px-3 sm:py-1.5 sm:text-[12px]"
                >
                  {panel.microLink.label[lang]}
                </Link>
              )
            ) : null}
          </div>

          <div className="mt-2 flex flex-col gap-1.5 sm:mt-4 sm:grid sm:grid-cols-3 sm:gap-2.5">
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
    <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-3 pt-[58px] pb-3 md:px-8 md:pt-[84px] lg:min-h-0 lg:pb-6">
      {/* Top Semantic Block */}
      <div className="shrink-0 pb-2 lg:pb-5">
        <p className="text-[11px] leading-[14px] font-medium tracking-[0.06em] text-[var(--v3-text-muted)] sm:text-[13px]">
          {V3_HOME_COPY.eyebrow[lang]}
        </p>
        <h1 className="mt-0.5 max-w-none text-[19px] leading-[1.14] font-bold tracking-[-0.025em] [text-wrap:balance] sm:text-[30px] lg:text-[34px] xl:text-[38px]">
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
          "min-h-[196px] sm:min-h-[245px]"
        )}

        {/* Mobile seam slot between top and bottom panels */}
        <div className="mascot-seam-slot relative z-20 flex items-center justify-center py-0.5 lg:hidden">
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
          "min-h-[204px] sm:min-h-[250px]"
        )}
      </div>
    </main>
  );
}
