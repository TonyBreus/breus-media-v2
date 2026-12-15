"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

export type HeroBeforeAfterNicheId =
  | "apartment"
  | "glovo-menu"
  | "wine-brand"
  | "floorplan";

export interface HeroBeforeAfterItem {
  id: HeroBeforeAfterNicheId;
  label: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface HeroBeforeAfterShowcaseProps {
  items: HeroBeforeAfterItem[];
  beforeLabel: string;
  afterLabel: string;
  hintText: string;
  switcherAriaLabel: string;
  sliderAriaLabel: string;
}

const MIN_POSITION = 2;
const MAX_POSITION = 98;
const DEFAULT_POSITION = 50;
const DEMO_DELAY_MS = 450;
const DEMO_DURATION_MS = 2200;

function clampPosition(value: number): number {
  return Math.max(MIN_POSITION, Math.min(MAX_POSITION, value));
}

function easeInOutCosine(t: number): number {
  return (1 - Math.cos(Math.PI * t)) / 2;
}

function computeDemoPosition(progress: number): number {
  if (progress <= 0.32) {
    const local = easeInOutCosine(progress / 0.32);
    return 50 + (72 - 50) * local;
  }
  if (progress <= 0.72) {
    const local = easeInOutCosine((progress - 0.32) / 0.4);
    return 72 + (28 - 72) * local;
  }
  const local = easeInOutCosine((progress - 0.72) / 0.28);
  return 28 + (50 - 28) * local;
}

export function HeroBeforeAfterShowcase({
  items,
  beforeLabel,
  afterLabel,
  hintText,
  switcherAriaLabel,
  sliderAriaLabel,
}: HeroBeforeAfterShowcaseProps) {
  const [activeId, setActiveId] = useState<HeroBeforeAfterNicheId>(
    () => items[0]?.id ?? "apartment"
  );
  const [position, setPosition] = useState<number>(DEFAULT_POSITION);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<boolean>(false);
  const activePointerIdRef = useRef<number | null>(null);
  const demoStoppedRef = useRef<boolean>(false);
  const demoTimerRef = useRef<number | null>(null);
  const demoRafRef = useRef<number | null>(null);

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const stopDemo = useCallback(() => {
    demoStoppedRef.current = true;
    if (demoTimerRef.current !== null) {
      window.clearTimeout(demoTimerRef.current);
      demoTimerRef.current = null;
    }
    if (demoRafRef.current !== null) {
      window.cancelAnimationFrame(demoRafRef.current);
      demoRafRef.current = null;
    }
  }, []);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(pct));
  }, []);

  // Preload inactive pairs on mount so niche switching is instantaneous
  useEffect(() => {
    if (items.length <= 1) return;
    for (const item of items.slice(1)) {
      const beforeImg = new window.Image();
      beforeImg.decoding = "async";
      beforeImg.src = item.beforeSrc;

      const afterImg = new window.Image();
      afterImg.decoding = "async";
      afterImg.src = item.afterSrc;
    }
  }, [items]);

  // One-time demo sweep (50% -> 72% -> 28% -> 50%) respecting reduced motion
  useEffect(() => {
    if (demoStoppedRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    demoTimerRef.current = window.setTimeout(() => {
      if (demoStoppedRef.current) return;
      const startTime = performance.now();

      const step = (now: number) => {
        if (demoStoppedRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, Math.max(0, elapsed / DEMO_DURATION_MS));
        setPosition(computeDemoPosition(progress));

        if (progress < 1) {
          demoRafRef.current = window.requestAnimationFrame(step);
        } else {
          demoRafRef.current = null;
          setPosition(DEFAULT_POSITION);
        }
      };

      demoRafRef.current = window.requestAnimationFrame(step);
    }, DEMO_DELAY_MS);

    return () => {
      if (demoTimerRef.current !== null) {
        window.clearTimeout(demoTimerRef.current);
        demoTimerRef.current = null;
      }
      if (demoRafRef.current !== null) {
        window.cancelAnimationFrame(demoRafRef.current);
        demoRafRef.current = null;
      }
    };
  }, []);

  // Native non-passive touch-lock matching HeroPanorama360.tsx
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const handleTouchStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement | null)?.closest("[data-showcase-control]")) {
        return;
      }
      stopDemo();
      setHasInteracted(true);
      if (e.touches.length === 1 && e.cancelable) {
        e.preventDefault();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if ((e.target as HTMLElement | null)?.closest("[data-showcase-control]")) {
        return;
      }
      if (e.touches.length === 1 && e.cancelable) {
        e.preventDefault();
      }
    };

    stage.addEventListener("touchstart", handleTouchStart, { passive: false });
    stage.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      stage.removeEventListener("touchstart", handleTouchStart);
      stage.removeEventListener("touchmove", handleTouchMove);
    };
  }, [stopDemo]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if ((e.target as HTMLElement | null)?.closest("[data-showcase-control]")) {
      return;
    }

    stopDemo();
    setHasInteracted(true);
    draggingRef.current = true;
    activePointerIdRef.current = e.pointerId;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }

    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || activePointerIdRef.current !== e.pointerId) {
      return;
    }
    updatePositionFromClientX(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    draggingRef.current = false;
    activePointerIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic release errors
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement | null)?.closest("[data-showcase-control]")) {
      return;
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stopDemo();
      setHasInteracted(true);
      setPosition((prev) => clampPosition(prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stopDemo();
      setHasInteracted(true);
      setPosition((prev) => clampPosition(prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      stopDemo();
      setHasInteracted(true);
      setPosition(MIN_POSITION);
    } else if (e.key === "End") {
      e.preventDefault();
      stopDemo();
      setHasInteracted(true);
      setPosition(MAX_POSITION);
    }
  };

  const handleSelectItem = (id: HeroBeforeAfterNicheId) => {
    stopDemo();
    setHasInteracted(true);
    setActiveId(id);
  };

  if (!activeItem) return null;

  const roundedPosition = Math.round(position);
  const hideBeforePill = position < 16;
  const hideAfterPill = position > 84;

  return (
    <div
      ref={stageRef}
      data-testid="hero-before-after-showcase"
      role="slider"
      tabIndex={0}
      aria-label={sliderAriaLabel}
      aria-valuemin={MIN_POSITION}
      aria-valuemax={MAX_POSITION}
      aria-valuenow={roundedPosition}
      aria-valuetext={`${beforeLabel} ${roundedPosition}% / ${afterLabel} ${
        100 - roundedPosition
      }%`}
      style={{
        touchAction: "none",
        overscrollBehavior: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
      className="v3-focus-ring relative aspect-[16/9] w-full cursor-ew-resize overflow-hidden bg-[#111214] select-none"
    >
      {/* Base layer: After */}
      <img
        src={activeItem.afterSrc}
        alt={activeItem.afterAlt}
        fetchPriority="high"
        draggable={false}
        className="h-full w-full object-cover"
      />

      {/* Clipped overlay: Before */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={activeItem.beforeSrc}
          alt={activeItem.beforeAlt}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Curtain hairline + centered round handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10"
        style={{ left: `${position}%` }}
      >
        <div className="h-full w-[2px] -translate-x-1/2 bg-white/95 shadow-[0_0_10px_rgba(0,0,0,0.45)]" />
        <div className="absolute top-1/2 left-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#111214]/80 text-white shadow-md backdrop-blur-sm">
          <ChevronsLeftRight className="h-4 w-4 shrink-0" />
        </div>
      </div>

      {/* Top-left Before corner pill */}
      <span
        aria-hidden={hideBeforePill}
        className={`pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full border border-white/15 bg-[#111214]/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm transition-opacity duration-200 sm:top-3 sm:left-3 sm:px-3 sm:text-xs ${
          hideBeforePill ? "opacity-0" : "opacity-100"
        }`}
      >
        {beforeLabel}
      </span>

      {/* Top-center subtle interaction hint (fades out after first interaction) */}
      <span
        data-testid="hero-showcase-hint"
        aria-hidden={hasInteracted}
        className={`pointer-events-none absolute top-2.5 left-1/2 z-10 max-w-[165px] -translate-x-1/2 truncate rounded-full bg-[#111214]/65 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur-sm transition-opacity duration-300 sm:top-3 sm:max-w-[240px] sm:text-[11px] ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        {hintText}
      </span>

      {/* Top-right After corner pill */}
      <span
        aria-hidden={hideAfterPill}
        className={`pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111214]/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm transition-opacity duration-200 sm:top-3 sm:right-3 sm:px-3 sm:text-xs ${
          hideAfterPill ? "opacity-0" : "opacity-100"
        }`}
      >
        <span
          className="h-2 w-2 rounded-full bg-[#D95D39]"
          aria-hidden="true"
        />
        <span>{afterLabel}</span>
      </span>

      {/* Bottom 4-pill niche switcher */}
      <div
        data-testid="hero-showcase-switcher"
        data-showcase-control="true"
        role="group"
        aria-label={switcherAriaLabel}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        className="absolute inset-x-2 bottom-2 z-20 flex justify-start sm:inset-x-3 sm:bottom-3"
      >
        <div
          data-showcase-control="true"
          className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/15 bg-[#111214]/80 p-0.5 backdrop-blur-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                data-showcase-control="true"
                data-testid={`showcase-tab-${item.id}`}
                aria-pressed={isActive}
                onClick={() => handleSelectItem(item.id)}
                className={`v3-focus-ring shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors sm:px-3 sm:text-xs ${
                  isActive
                    ? "bg-white text-[#111214] shadow-xs"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
