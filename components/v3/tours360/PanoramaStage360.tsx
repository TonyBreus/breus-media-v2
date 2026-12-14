"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PanoramaStage360Props {
  image: string;
  imageAlt: string;
  // Reserved hook for attaching a future companion mascot outside the clean frame:
  // companionSlot?: React.ReactNode;
}

const TILE_RATIO = 16 / 9;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestSignedAngleDiff(targetDeg: number, currentDeg: number): number {
  let diff = normalizeDeg(targetDeg) - normalizeDeg(currentDeg);
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff;
}

export function PanoramaStage360({
  image,
  imageAlt,
}: PanoramaStage360Props) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const simRef = useRef({
    yaw: 0,
    targetYaw: null as number | null,
    velocityDegPerSec: 0,
    holdDirection: 0 as -1 | 0 | 1,
    holdStartedAt: 0,
    tileWidth: 1200,
    viewportWidth: 960,
    pointerId: null as number | null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    gestureMode: "idle" as "idle" | "pending" | "pan" | "scroll",
  });

  const syncDomFromYaw = useCallback((nextYaw: number) => {
    const sim = simRef.current;
    const wrappedYaw = normalizeDeg(nextYaw);
    const tileW = Math.max(sim.tileWidth, 320);

    const rawOffset = -(wrappedYaw / 360) * tileW;
    const centerOffset = rawOffset - tileW + sim.viewportWidth / 2;
    const wrappedOffset = ((centerOffset % tileW) + tileW) % tileW - tileW;

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${wrappedOffset.toFixed(2)}px, 0px, 0px)`;
    }

    if (thumbRef.current) {
      const progressPct = (wrappedYaw / 360) * 100;
      thumbRef.current.style.left = `${progressPct.toFixed(2)}%`;
    }

    if (viewportRef.current) {
      viewportRef.current.setAttribute("data-yaw", String(Math.round(wrappedYaw) % 360));
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReduced(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const el = viewportRef.current;
    if (!el) return () => mq.removeEventListener("change", syncMotion);

    const measure = () => {
      const rect = el.getBoundingClientRect();
      simRef.current.viewportWidth = rect.width || 960;
      simRef.current.tileWidth = Math.max(rect.height * TILE_RATIO, rect.width * 1.35);
      if (trackRef.current) {
        trackRef.current.style.width = `${(simRef.current.tileWidth * 3).toFixed(0)}px`;
      }
      syncDomFromYaw(simRef.current.yaw);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", syncMotion);
    };
  }, [syncDomFromYaw]);

  useEffect(() => {
    let rafId = 0;
    let lastFrame = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(Math.max((now - lastFrame) / 1000, 0.001), 0.05);
      lastFrame = now;
      const sim = simRef.current;

      if (sim.holdDirection !== 0) {
        sim.targetYaw = null;
        sim.velocityDegPerSec = 0;
        const speed = prefersReduced ? 55 : 74;
        sim.yaw = normalizeDeg(sim.yaw + sim.holdDirection * speed * dt);
      } else if (sim.gestureMode !== "pan") {
        if (sim.targetYaw !== null) {
          const diff = shortestSignedAngleDiff(sim.targetYaw, sim.yaw);
          if (prefersReduced || Math.abs(diff) < 0.25) {
            sim.yaw = normalizeDeg(sim.targetYaw);
            sim.targetYaw = null;
          } else {
            sim.yaw = normalizeDeg(sim.yaw + diff * (1 - Math.exp(-8.5 * dt)));
          }
        } else if (!prefersReduced && Math.abs(sim.velocityDegPerSec) > 0.4) {
          sim.yaw = normalizeDeg(sim.yaw + sim.velocityDegPerSec * dt);
          sim.velocityDegPerSec *= Math.exp(-4.6 * dt);
          if (Math.abs(sim.velocityDegPerSec) < 0.4) {
            sim.velocityDegPerSec = 0;
          }
        }
      }

      syncDomFromYaw(sim.yaw);
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, syncDomFromYaw]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest("button")) return;

    const sim = simRef.current;
    sim.pointerId = e.pointerId;
    sim.startX = e.clientX;
    sim.startY = e.clientY;
    sim.lastX = e.clientX;
    sim.lastTime = performance.now();
    sim.targetYaw = null;
    sim.velocityDegPerSec = 0;

    if (e.pointerType === "touch") {
      sim.gestureMode = "pending";
    } else {
      sim.gestureMode = "pan";
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const sim = simRef.current;
    if (
      sim.pointerId !== e.pointerId ||
      sim.gestureMode === "idle" ||
      sim.gestureMode === "scroll"
    ) {
      return;
    }

    if (sim.gestureMode === "pending") {
      const dx = Math.abs(e.clientX - sim.startX);
      const dy = Math.abs(e.clientY - sim.startY);
      if (dx < 7 && dy < 7) return;

      if (dy > dx) {
        sim.gestureMode = "scroll";
        return;
      }

      sim.gestureMode = "pan";
      setIsDragging(true);
      sim.lastX = e.clientX;
      sim.lastTime = performance.now();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if pointer already released
      }
    }

    const now = performance.now();
    const dt = Math.max((now - sim.lastTime) / 1000, 0.008);
    const deltaX = e.clientX - sim.lastX;
    const degPerPx = 360 / Math.max(sim.tileWidth, 480);
    const deltaDeg = -deltaX * degPerPx;

    sim.yaw = normalizeDeg(sim.yaw + deltaDeg);
    sim.velocityDegPerSec = Math.max(-240, Math.min(240, deltaDeg / dt));
    sim.lastX = e.clientX;
    sim.lastTime = now;
    syncDomFromYaw(sim.yaw);
  };

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const sim = simRef.current;
    if (sim.pointerId !== e.pointerId) return;
    if (sim.gestureMode === "pan" && e.currentTarget.hasPointerCapture(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    sim.pointerId = null;
    sim.gestureMode = "idle";
    setIsDragging(false);
  };

  const startArrowHold = (dir: -1 | 1) => {
    const sim = simRef.current;
    sim.holdDirection = dir;
    sim.holdStartedAt = performance.now();
    sim.targetYaw = null;
    sim.velocityDegPerSec = 0;
  };

  const stopArrowHold = (dir: -1 | 1) => {
    const sim = simRef.current;
    if (sim.holdDirection === dir) {
      const heldMs = performance.now() - sim.holdStartedAt;
      sim.holdDirection = 0;
      if (heldMs < 180) {
        sim.targetYaw = normalizeDeg(sim.yaw + dir * 55);
      }
    }
  };

  const stepFromKeyboard = (dir: -1 | 1) => {
    const sim = simRef.current;
    sim.holdDirection = 0;
    sim.velocityDegPerSec = 0;
    sim.targetYaw = normalizeDeg(sim.yaw + dir * 55);
  };

  return (
    <div
      ref={viewportRef}
      data-testid="panorama-stage-360"
      data-yaw="0"
      role="region"
      aria-label="Интерактивная 360°-панорама"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepFromKeyboard(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepFromKeyboard(-1);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      style={{ touchAction: "pan-y" }}
      className={`v3-focus-ring group relative aspect-[16/10] min-h-[290px] w-full overflow-hidden rounded-[28px] border border-[var(--v3-surface-border)] bg-[#0A1322] shadow-[var(--v3-glass-shadow)] select-none sm:aspect-[16/9] sm:min-h-[380px] lg:aspect-[21/10] ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Seamless 3-copy horizontal panorama ribbon */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 flex h-full will-change-transform"
      >
        {[0, 1, 2].map((copyIdx) => (
          <img
            key={copyIdx}
            src={image}
            alt={copyIdx === 1 ? imageAlt : ""}
            draggable={false}
            className="h-full w-1/3 shrink-0 object-cover"
          />
        ))}
      </div>

      {/* Subtle bottom edge vignette so position track stays legible without hiding interior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070C16]/35 to-transparent"
      />

      {/* Left glass arrow button */}
      <button
        type="button"
        data-testid="panorama-arrow-left"
        aria-label="Повернуть панораму влево"
        onPointerDown={(e) => {
          e.stopPropagation();
          startArrowHold(-1);
        }}
        onPointerUp={() => stopArrowHold(-1)}
        onPointerLeave={() => {
          if (simRef.current.holdDirection === -1) simRef.current.holdDirection = 0;
        }}
        onPointerCancel={() => {
          if (simRef.current.holdDirection === -1) simRef.current.holdDirection = 0;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            stepFromKeyboard(-1);
          }
        }}
        className="v3-focus-ring v3-btn-tactile absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#070C16]/45 text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-[#070C16]/68 sm:left-4 sm:h-11 sm:w-11"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Right glass arrow button */}
      <button
        type="button"
        data-testid="panorama-arrow-right"
        aria-label="Повернуть панораму вправо"
        onPointerDown={(e) => {
          e.stopPropagation();
          startArrowHold(1);
        }}
        onPointerUp={() => stopArrowHold(1)}
        onPointerLeave={() => {
          if (simRef.current.holdDirection === 1) simRef.current.holdDirection = 0;
        }}
        onPointerCancel={() => {
          if (simRef.current.holdDirection === 1) simRef.current.holdDirection = 0;
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            stepFromKeyboard(1);
          }
        }}
        className="v3-focus-ring v3-btn-tactile absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#070C16]/45 text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-[#070C16]/68 sm:right-4 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Subtle bottom position indicator track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-1/2 z-10 h-1 w-24 -translate-x-1/2 overflow-hidden rounded-full bg-white/28 backdrop-blur-xs sm:w-32"
      >
        <div
          ref={thumbRef}
          className="absolute top-0 h-full w-6 -translate-x-1/2 rounded-full bg-white/90"
          style={{ left: "0%" }}
        />
      </div>
    </div>
  );
}
