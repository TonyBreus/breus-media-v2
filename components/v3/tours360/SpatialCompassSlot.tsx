"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export interface MascotSlotProps {
  /** Drop-in replacement node when swapping the optical compass for another mascot */
  replacement?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Isolated swappable mascot slot for /v3/tours-360.
 * Keeping fixed dimensions here guarantees zero layout reflow when swapping companions.
 */
export function MascotSlot({
  replacement,
  children,
  className = "",
}: MascotSlotProps) {
  return (
    <div
      data-mascot-slot="tours-360"
      className={`relative flex h-[68px] w-[68px] shrink-0 items-center justify-center sm:h-[80px] sm:w-[80px] ${className}`}
    >
      {replacement ?? children}
    </div>
  );
}

export interface SpatialCompassSlotProps {
  yawDeg: number;
  caption?: string;
  onStepAngle?: () => void;
  replacement?: React.ReactNode;
}

export function SpatialCompassSlot({
  yawDeg,
  caption = "Оптический видоискатель 360°",
  onStepAngle,
  replacement,
}: SpatialCompassSlotProps) {
  const uid = useId().replace(/:/g, "");
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const needleRef = useRef<SVGGElement | null>(null);
  const irisRef = useRef<SVGGElement | null>(null);

  const [prefersReduced, setPrefersReduced] = useState(false);

  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    weight: 0,
    lastMs: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    if (mq.matches) {
      if (irisRef.current) {
        irisRef.current.style.transform = "translate3d(0px, 0px, 0px)";
      }
      return () => mq.removeEventListener("change", sync);
    }

    let rafId: number | null = null;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = btnRef.current;
      if (!el || el.getClientRects().length === 0) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
      pointerRef.current.weight = 1;
      pointerRef.current.lastMs = performance.now();
    };

    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      const p = pointerRef.current;
      if (p.weight > 0 && now - p.lastMs > 2200) {
        p.weight = Math.max(0, p.weight - dt * 0.9);
      }

      const alpha = 1 - Math.exp(-9.5 * dt);
      p.curX += (p.targetX * p.weight - p.curX) * alpha;
      p.curY += (p.targetY * p.weight - p.curY) * alpha;

      if (irisRef.current) {
        irisRef.current.style.transform = `translate3d(${(p.curX * 3.8).toFixed(2)}px, ${(p.curY * 3.8).toFixed(2)}px, 0px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const normalizedYaw = ((Math.round(yawDeg) % 360) + 360) % 360;

  return (
    <MascotSlot replacement={replacement}>
      <button
        ref={btnRef}
        type="button"
        onClick={onStepAngle}
        data-testid="spatial-compass-slot"
        aria-label={`${caption} — ${normalizedYaw}°. Нажмите для поворота на 90°`}
        title={`${caption} (${normalizedYaw}°)`}
        className="v3-focus-ring v3-btn-tactile group relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border border-[var(--v3-surface-border-strong)] bg-[var(--v3-glass-strong)] shadow-[var(--v3-glass-shadow)] backdrop-blur-xl transition-transform hover:scale-[1.03]"
      >
        <svg
          viewBox="0 0 88 88"
          className="h-full w-full overflow-visible p-1"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`compass-arc-${uid}`} x1="8" y1="8" x2="80" y2="80">
              <stop offset="0%" stopColor="var(--v3-accent-gold)" />
              <stop offset="100%" stopColor="var(--v3-accent-sky)" />
            </linearGradient>
          </defs>

          {/* Outer hairline ring */}
          <circle
            cx="44"
            cy="44"
            r="39"
            stroke="var(--v3-surface-border)"
            strokeWidth="1"
          />

          {/* Cardinal degree ticks (0°, 90°, 180°, 270°) */}
          <path
            d="M44 3V8M44 80V85M3 44H8M80 44H85"
            stroke="var(--v3-accent-gold)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />

          {/* Subtle dashed optical ring */}
          <circle
            cx="44"
            cy="44"
            r="30"
            stroke="var(--v3-accent-sky)"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          {/* Rotating FOV sector & azimuth needle synced to PanoramaStage360 */}
          <g
            ref={needleRef}
            style={{
              transform: `rotate(${yawDeg}deg)`,
              transformOrigin: "44px 44px",
              transition: prefersReduced ? "none" : "transform 110ms linear",
            }}
          >
            {/* 60-degree field of view arc */}
            <path
              d="M44 10 A34 34 0 0 1 68 20"
              stroke={`url(#compass-arc-${uid})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M44 10 A34 34 0 0 0 20 20"
              stroke={`url(#compass-arc-${uid})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Azimuth pointer dot */}
            <circle cx="44" cy="10" r="3.2" fill="var(--v3-accent-gold)" />
          </g>

          {/* Inner optical iris tracking pointer subtly */}
          <g ref={irisRef}>
            <circle
              cx="44"
              cy="44"
              r="14"
              fill="var(--v3-accent-gold-soft)"
              stroke={`url(#compass-arc-${uid})`}
              strokeWidth="1.4"
            />
            <circle cx="44" cy="44" r="5.5" fill="var(--v3-accent-gold)" />
            <circle cx="42" cy="42" r="1.8" fill="#FFFFFF" fillOpacity="0.92" />
          </g>
        </svg>

        {/* Live compact degree badge at bottom rim */}
        <span className="pointer-events-none absolute -bottom-2 rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-glass-strong)] px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-[var(--v3-text)] tabular-nums shadow-xs">
          {String(normalizedYaw).padStart(3, "0")}°
        </span>
      </button>
    </MascotSlot>
  );
}
