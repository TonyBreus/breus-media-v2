"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import type { MascotGazeTarget } from "./DigitalCoreMascot";

export interface KorobchonokModuleProps {
  gazeTarget?: MascotGazeTarget;
  ariaLabel?: string;
  onActivate?: () => void;
  className?: string;
}

const GAZE_VECTORS: Record<MascotGazeTarget, { x: number; y: number }> = {
  center: { x: 0, y: 0 },
  left: { x: -0.82, y: 0.04 },
  right: { x: 0.82, y: 0.04 },
  up: { x: 0, y: -0.78 },
  down: { x: 0, y: 0.78 },
};

export function KorobchonokModule({
  gazeTarget = "center",
  ariaLabel = "Коробчонок Breus Media",
  onActivate,
  className = "",
}: KorobchonokModuleProps): React.JSX.Element {
  const uid = useId().replace(/:/g, "");
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<SVGGElement | null>(null);
  const eyesRef = useRef<SVGGElement | null>(null);
  const leftEarRef = useRef<SVGGElement | null>(null);
  const rightEarRef = useRef<SVGGElement | null>(null);

  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  const animRef = useRef({
    gazeX: 0,
    gazeY: 0,
    pointerX: 0,
    pointerY: 0,
    pointerWeight: 0,
    lastPointerMs: 0,
    curX: 0,
    curY: 0,
    hopUntilMs: 0,
    elapsed: 0,
  });

  useEffect(() => {
    const vec = GAZE_VECTORS[gazeTarget] ?? GAZE_VECTORS.center;
    animRef.current.gazeX = vec.x;
    animRef.current.gazeY = vec.y;
    if (gazeTarget !== "center") {
      animRef.current.pointerWeight *= 0.3;
    }
    if (prefersReduced && eyesRef.current) {
      eyesRef.current.style.transform = `translate3d(${(vec.x * 3.5).toFixed(2)}px, ${(vec.y * 3).toFixed(2)}px, 0px)`;
    }
  }, [gazeTarget, prefersReduced]);

  // Subtle natural blink cycle
  useEffect(() => {
    if (prefersReduced) return;
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 150);
    }, 4200);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [prefersReduced]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    if (mq.matches) {
      return () => mq.removeEventListener("change", sync);
    }

    let rafId: number | null = null;
    let lastTime = performance.now();

    const isElementVisible = () => {
      const el = btnRef.current;
      return Boolean(el && el.getClientRects().length > 0 && !document.hidden);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = btnRef.current;
      if (!el || el.getClientRects().length === 0) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.4, 200)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.4, 200)));
      const state = animRef.current;
      state.pointerX = nx;
      state.pointerY = ny;
      state.pointerWeight = 1;
      state.lastPointerMs = performance.now();
    };

    const frame = (now: number) => {
      if (!isElementVisible()) {
        rafId = null;
        return;
      }

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const state = animRef.current;
      state.elapsed += dt;

      if (state.pointerWeight > 0 && now - state.lastPointerMs > 2400) {
        state.pointerWeight = Math.max(0, state.pointerWeight - dt * 0.85);
      }

      const alpha = 1 - Math.exp(-10 * dt);
      const targetX =
        state.gazeX * (1 - 0.35 * state.pointerWeight) +
        state.pointerX * 0.78 * state.pointerWeight;
      const targetY =
        state.gazeY * (1 - 0.35 * state.pointerWeight) +
        state.pointerY * 0.65 * state.pointerWeight;

      state.curX += (targetX - state.curX) * alpha;
      state.curY += (targetY - state.curY) * alpha;

      let hopY = 0;
      if (now < state.hopUntilMs) {
        const p = 1 - (state.hopUntilMs - now) / 360;
        hopY = -Math.sin(p * Math.PI) * 5;
      }

      const floatY = Math.sin(state.elapsed * 2.1) * 1.6 + hopY;
      const tiltDeg = state.curX * 5.5;

      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate3d(0px, ${floatY.toFixed(2)}px, 0px) rotate(${tiltDeg.toFixed(2)}deg)`;
        bodyRef.current.style.transformOrigin = "60px 66px";
      }

      if (eyesRef.current) {
        eyesRef.current.style.transform = `translate3d(${(state.curX * 4.2).toFixed(2)}px, ${(state.curY * 3.1).toFixed(2)}px, 0px)`;
      }

      const earWiggle = Math.sin(state.elapsed * 2.1) * 2.4;
      if (leftEarRef.current) {
        leftEarRef.current.style.transform = `rotate(${(-14 + earWiggle - state.curX * 6).toFixed(2)}deg)`;
        leftEarRef.current.style.transformOrigin = "36px 38px";
      }
      if (rightEarRef.current) {
        rightEarRef.current.style.transform = `rotate(${(14 - earWiggle - state.curX * 6).toFixed(2)}deg)`;
        rightEarRef.current.style.transformOrigin = "84px 38px";
      }

      rafId = window.requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (rafId === null && isElementVisible()) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const syncVisibility = () => {
      if (isElementVisible()) {
        startLoop();
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && btnRef.current) {
      ro = new ResizeObserver(syncVisibility);
      ro.observe(btnRef.current);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", syncVisibility);
    startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", syncVisibility);
      mq.removeEventListener("change", sync);
    };
  }, [prefersReduced]);

  const handleClick = useCallback(() => {
    animRef.current.hopUntilMs = performance.now() + 360;
    onActivate?.();
  }, [onActivate]);

  return (
    <button
      ref={btnRef}
      type="button"
      data-testid="korobchonok-mascot"
      data-gaze={gazeTarget}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`v3-focus-ring group relative inline-flex h-[68px] w-[68px] shrink-0 cursor-pointer items-center justify-center bg-transparent select-none lg:h-[118px] lg:w-[118px] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`kraft-front-${uid}`} x1="26" y1="36" x2="90" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D3A97D" />
            <stop offset="100%" stopColor="#C89D70" />
          </linearGradient>
          <linearGradient id={`kraft-side-${uid}`} x1="78" y1="34" x2="96" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BA8D60" />
            <stop offset="100%" stopColor="#A6774B" />
          </linearGradient>
        </defs>

        {/* Soft ground contact shadow directly beneath feet — strictly NO white circle */}
        <ellipse
          cx="60"
          cy="104"
          rx="27"
          ry="5.5"
          fill="rgba(12, 14, 19, 0.28)"
        />

        {/* Character assembly */}
        <g ref={bodyRef}>
          {/* Little cardboard legs */}
          <path
            d="M46 92V100C46 101.5 47.5 102.5 49 102.5H52.5"
            stroke="#EAD7BE"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M46 92V100C46 101.5 47.5 102.5 49 102.5H52.5"
            stroke="#9B6E44"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M72 92V100C72 101.5 73.5 102.5 75 102.5H78.5"
            stroke="#EAD7BE"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M72 92V100C72 101.5 73.5 102.5 75 102.5H78.5"
            stroke="#9B6E44"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Left & Right flap ears */}
          <g ref={leftEarRef}>
            <path
              d="M32 39L20 26C18.8 24.7 19.6 22.6 21.4 22.5L38 21.5C39.6 21.4 40.9 22.8 40.6 24.4L38 39Z"
              fill="#C89D70"
              stroke="#EAD7BE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M25 27L35 35" stroke="#B08357" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          <g ref={rightEarRef}>
            <path
              d="M88 39L100 26C101.2 24.7 100.4 22.6 98.6 22.5L82 21.5C80.4 21.4 79.1 22.8 79.4 24.4L82 39Z"
              fill="#B08357"
              stroke="#EAD7BE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M95 27L85 35" stroke="#8C623A" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* 3D Side cardboard face */}
          <path
            d="M84 36L94 42C95.2 42.8 96 44.1 96 45.6V85C96 86.6 95.1 88 93.7 88.7L84 93V36Z"
            fill={`url(#kraft-side-${uid})`}
            stroke="#EAD7BE"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Top flap depth */}
          <path
            d="M32 36L42 30H86L94 42H84L32 36Z"
            fill="#DCBA92"
            stroke="#EAD7BE"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Front kraft cardboard body */}
          <rect
            x="28"
            y="36"
            width="56"
            height="57"
            rx="11"
            fill={`url(#kraft-front-${uid})`}
            stroke="#EAD7BE"
            strokeWidth="2.2"
          />

          {/* Subtle corrugated inner crease */}
          <line
            x1="34"
            y1="84"
            x2="78"
            y2="84"
            stroke="#9B6E44"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Terracotta packing tape on top rim */}
          <path
            d="M47 31H69L67 45C66.8 46.2 65.8 47 64.6 47H49.4C48.2 47 47.2 46.2 47 45V31Z"
            fill="#D95D39"
            stroke="#F2E2CA"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line
            x1="51"
            y1="38.5"
            x2="65"
            y2="38.5"
            stroke="#FAF8F4"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Expressive eyes & friendly smile */}
          <g ref={eyesRef}>
            {isBlinking ? (
              <>
                <path
                  d="M41 61.5C43 63.5 46 63.5 48 61.5"
                  stroke="#1C1917"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M64 61.5C66 63.5 69 63.5 71 61.5"
                  stroke="#1C1917"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Left eye */}
                <circle cx="44.5" cy="61" r="4.8" fill="#1C1917" />
                <circle cx="43.1" cy="59.3" r="1.65" fill="#FFFFFF" />
                <circle cx="46.1" cy="62.6" r="0.8" fill="#FFFFFF" fillOpacity="0.7" />

                {/* Right eye */}
                <circle cx="67.5" cy="61" r="4.8" fill="#1C1917" />
                <circle cx="66.1" cy="59.3" r="1.65" fill="#FFFFFF" />
                <circle cx="69.1" cy="62.6" r="0.8" fill="#FFFFFF" fillOpacity="0.7" />
              </>
            )}

            {/* Warm cheek blush & gentle smile */}
            <ellipse cx="38" cy="68.5" rx="3" ry="1.6" fill="#D95D39" fillOpacity="0.32" />
            <ellipse cx="74" cy="68.5" rx="3" ry="1.6" fill="#D95D39" fillOpacity="0.32" />
            <path
              d="M51 69.5C53.5 72.3 58.5 72.3 61 69.5"
              stroke="#1C1917"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </button>
  );
}
