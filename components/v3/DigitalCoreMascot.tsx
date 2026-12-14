"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";

export type MascotGazeTarget = "left" | "right" | "up" | "down" | "center";

export interface DigitalCoreMascotProps {
  gazeTarget?: MascotGazeTarget;
  ariaLabel?: string;
  onActivate?: () => void;
  className?: string;
}

const GAZE_VECTORS: Record<MascotGazeTarget, { x: number; y: number }> = {
  center: { x: 0, y: 0 },
  left: { x: -0.78, y: 0.04 },
  right: { x: 0.78, y: 0.04 },
  up: { x: 0, y: -0.78 },
  down: { x: 0, y: 0.78 },
};

const PULSE_DURATION_MS = 420;

export function DigitalCoreMascot({
  gazeTarget = "center",
  ariaLabel = "Цифровое оптическое ядро Breus",
  onActivate,
  className = "",
}: DigitalCoreMascotProps): React.JSX.Element {
  const uid = useId().replace(/:/g, "");

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const sphereRef = useRef<HTMLDivElement | null>(null);
  const coreBlobRef = useRef<HTMLDivElement | null>(null);
  const outerGyroRef = useRef<HTMLDivElement | null>(null);
  const innerGyroRef = useRef<HTMLDivElement | null>(null);
  const irisGroupRef = useRef<HTMLDivElement | null>(null);
  const apertureSvgRef = useRef<SVGSVGElement | null>(null);
  const pulseRingRef = useRef<HTMLDivElement | null>(null);

  const [prefersReduced, setPrefersReduced] = useState(false);

  // Mutable animation state (kept in ref so 60fps RAF never triggers React re-renders)
  const animRef = useRef({
    gazeX: 0,
    gazeY: 0,
    pointerX: 0,
    pointerY: 0,
    pointerWeight: 0,
    lastPointerMs: 0,
    scrollTargetAngle: 0,
    scrollAngle: 0,
    scrollOffsetY: 0,
    currentX: 0,
    currentY: 0,
    gyroSpinOffset: 0,
    gyroImpulseVel: 0,
    pulseUntilMs: 0,
    lastPointerDownPulseMs: 0,
    elapsed: 0,
  });

  // Sync gazeTarget prop into animation target (and static pose when reduced motion is active)
  useEffect(() => {
    const vec = GAZE_VECTORS[gazeTarget] ?? GAZE_VECTORS.center;
    animRef.current.gazeX = vec.x;
    animRef.current.gazeY = vec.y;
    // When gazeTarget is explicitly steered (e.g. mobile panel tap), reduce stale pointer override
    if (gazeTarget !== "center") {
      animRef.current.pointerWeight *= 0.35;
    }
    if (prefersReduced && irisGroupRef.current) {
      irisGroupRef.current.style.transform = `translate3d(${vec.x * 5}px, ${vec.y * 5}px, 0)`;
    }
  }, [gazeTarget, prefersReduced]);

  const triggerFocusPulse = useCallback(() => {
    if (prefersReduced) return;
    const now = performance.now();
    const state = animRef.current;
    state.pulseUntilMs = now + PULSE_DURATION_MS;
    state.gyroImpulseVel = 360; // degrees/sec brief gyro spin impulse
  }, [prefersReduced]);

  const handlePointerDown = useCallback(() => {
    animRef.current.lastPointerDownPulseMs = performance.now();
    triggerFocusPulse();
  }, [triggerFocusPulse]);

  const handleClick = useCallback(() => {
    const now = performance.now();
    // Avoid duplicating the visual pulse if pointerdown just fired it; still fire for keyboard activation
    if (now - animRef.current.lastPointerDownPulseMs > 300) {
      triggerFocusPulse();
    }
    onActivate?.();
  }, [onActivate, triggerFocusPulse]);

  // Listen to prefers-reduced-motion, visibilitychange, pointermove, scroll, and drive 60fps RAF
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setPrefersReduced(mq.matches);
    syncReduced();
    mq.addEventListener("change", syncReduced);

    if (mq.matches) {
      // Static clean pose under reduced motion
      const vec = GAZE_VECTORS[animRef.current.gazeX === -0.78 ? "left" : animRef.current.gazeX === 0.78 ? "right" : animRef.current.gazeY === -0.78 ? "up" : animRef.current.gazeY === 0.78 ? "down" : "center"];
      if (sphereRef.current) sphereRef.current.style.transform = "";
      if (coreBlobRef.current) coreBlobRef.current.style.transform = "";
      if (outerGyroRef.current) {
        outerGyroRef.current.style.transform = "rotateX(64deg) rotateY(-18deg)";
      }
      if (innerGyroRef.current) {
        innerGyroRef.current.style.transform = "rotateX(56deg) rotateY(32deg)";
      }
      if (irisGroupRef.current) {
        irisGroupRef.current.style.transform = `translate3d(${vec.x * 5}px, ${vec.y * 5}px, 0)`;
      }
      if (apertureSvgRef.current) apertureSvgRef.current.style.transform = "";
      if (pulseRingRef.current) {
        pulseRingRef.current.style.opacity = "0";
        pulseRingRef.current.style.transform = "";
      }
      return () => {
        mq.removeEventListener("change", syncReduced);
      };
    }

    let rafId: number | null = null;
    let lastTime = performance.now();

    const isElementVisible = () => {
      const el = btnRef.current;
      return Boolean(el && el.getClientRects().length > 0 && !document.hidden);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = btnRef.current;
      if (!el || el.getClientRects().length === 0) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const normX = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.42, 220)));
      const normY = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.42, 220)));
      const state = animRef.current;
      state.pointerX = normX;
      state.pointerY = normY;
      state.pointerWeight = 1;
      state.lastPointerMs = performance.now();
    };

    const onScroll = () => {
      if (!isElementVisible()) return;
      const sy = window.scrollY || 0;
      const state = animRef.current;
      state.scrollTargetAngle = (sy * 0.14) % 360;
      state.scrollOffsetY = Math.max(-1, Math.min(1, (sy % 600) / 600 - 0.5)) * 2.5;
    };

    const applyFrame = (now: number) => {
      if (!isElementVisible()) {
        rafId = null;
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

      const state = animRef.current;
      state.elapsed += dt;

      // Gently decay pointer weight after 2.4s of pointer inactivity so gazeTarget + idle remain expressive
      if (state.pointerWeight > 0 && now - state.lastPointerMs > 2400) {
        state.pointerWeight = Math.max(0, state.pointerWeight - dt * 0.8);
      }

      // Exponential damping factor (frame-rate independent 60fps feel)
      const kLook = 10.5;
      const alphaLook = 1 - Math.exp(-kLook * dt);
      const alphaGyro = 1 - Math.exp(-7.5 * dt);

      // Subtle idle orbital drift
      const idleX = Math.sin(state.elapsed * 1.15) * 0.14;
      const idleY = Math.cos(state.elapsed * 0.92) * 0.12;

      const targetX =
        state.gazeX * (1 - 0.42 * state.pointerWeight) +
        state.pointerX * 0.92 * state.pointerWeight +
        idleX;
      const targetY =
        state.gazeY * (1 - 0.42 * state.pointerWeight) +
        state.pointerY * 0.92 * state.pointerWeight +
        idleY;

      state.currentX += (targetX - state.currentX) * alphaLook;
      state.currentY += (targetY - state.currentY) * alphaLook;

      state.scrollAngle += (state.scrollTargetAngle - state.scrollAngle) * alphaGyro;
      state.scrollOffsetY += (0 - state.scrollOffsetY) * (1 - Math.exp(-4.0 * dt));

      // Impulse decay on tap/click
      state.gyroSpinOffset += state.gyroImpulseVel * dt;
      state.gyroImpulseVel *= Math.exp(-6.2 * dt);
      if (Math.abs(state.gyroImpulseVel) < 0.2) state.gyroImpulseVel = 0;

      // Focus-lock pulse envelope [0..1]
      let pulseProgress = 0;
      let pulseEnvelope = 0;
      if (now < state.pulseUntilMs) {
        pulseProgress = 1 - (state.pulseUntilMs - now) / PULSE_DURATION_MS;
        pulseEnvelope = Math.sin(pulseProgress * Math.PI);
      }

      // Apply 3D sphere tilt & subtle elevation
      const tiltY = state.currentX * 14;
      const tiltX = -state.currentY * 14;
      const floatY = Math.sin(state.elapsed * 1.6) * 2.1 + state.scrollOffsetY;
      const pressScale = 1 - pulseEnvelope * 0.045;

      if (sphereRef.current) {
        sphereRef.current.style.transform = `translate3d(0px, ${floatY.toFixed(2)}px, 0px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${pressScale.toFixed(4)})`;
      }

      // Luminous Gemini-spectrum core breath & parallax shift
      const coreShiftX = state.currentX * 5.5;
      const coreShiftY = state.currentY * 5.5;
      const corePulseScale = 1 + Math.sin(state.elapsed * 2.1) * 0.04 + pulseEnvelope * 0.14;
      const coreSpin = state.elapsed * 18 + state.gyroSpinOffset * 0.45;
      if (coreBlobRef.current) {
        coreBlobRef.current.style.transform = `translate3d(${coreShiftX.toFixed(2)}px, ${coreShiftY.toFixed(2)}px, 0px) rotate(${coreSpin.toFixed(1)}deg) scale(${corePulseScale.toFixed(4)})`;
      }

      // Dual tilted 3D gyroscopic rings
      const outerRotZ = state.elapsed * 14 + state.scrollAngle + state.gyroSpinOffset;
      const outerTiltX = 64 + state.currentY * 10;
      const outerTiltY = -18 + state.currentX * 12;
      if (outerGyroRef.current) {
        outerGyroRef.current.style.transform = `rotateX(${outerTiltX.toFixed(2)}deg) rotateY(${outerTiltY.toFixed(2)}deg) rotateZ(${outerRotZ.toFixed(2)}deg)`;
      }

      const innerRotZ = -state.elapsed * 20 - state.scrollAngle * 0.65 - state.gyroSpinOffset * 0.75;
      const innerTiltX = 56 - state.currentY * 9;
      const innerTiltY = 32 + state.currentX * 10;
      if (innerGyroRef.current) {
        innerGyroRef.current.style.transform = `rotateX(${innerTiltX.toFixed(2)}deg) rotateY(${innerTiltY.toFixed(2)}deg) rotateZ(${innerRotZ.toFixed(2)}deg)`;
      }

      // Internal responsive optical iris/aperture reticle
      const irisX = state.currentX * 6.5;
      const irisY = state.currentY * 6.5;
      if (irisGroupRef.current) {
        irisGroupRef.current.style.transform = `translate3d(${irisX.toFixed(2)}px, ${irisY.toFixed(2)}px, 0px)`;
      }

      if (apertureSvgRef.current) {
        // Focus-lock tightens aperture briefly then relaxes
        const apertureScale = 1 - pulseEnvelope * 0.18;
        const apertureRot = state.currentX * 12 + state.gyroSpinOffset * 0.2;
        apertureSvgRef.current.style.transform = `rotate(${apertureRot.toFixed(2)}deg) scale(${apertureScale.toFixed(4)})`;
      }

      if (pulseRingRef.current) {
        if (pulseEnvelope > 0.01) {
          const ringScale = 0.78 + pulseProgress * 0.56;
          const ringOpacity = Math.max(0, (1 - pulseProgress) * 0.85);
          pulseRingRef.current.style.opacity = ringOpacity.toFixed(3);
          pulseRingRef.current.style.transform = `scale(${ringScale.toFixed(3)})`;
        } else {
          pulseRingRef.current.style.opacity = "0";
          pulseRingRef.current.style.transform = "scale(0.85)";
        }
      }

      rafId = window.requestAnimationFrame(applyFrame);
    };

    const startLoop = () => {
      if (rafId === null && isElementVisible()) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const syncLoopWithLayout = () => {
      if (isElementVisible()) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const onVisibilityChange = () => {
      syncLoopWithLayout();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && btnRef.current) {
      resizeObserver = new ResizeObserver(syncLoopWithLayout);
      resizeObserver.observe(btnRef.current);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncLoopWithLayout, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncLoopWithLayout);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      mq.removeEventListener("change", syncReduced);
    };
  }, [prefersReduced]);

  return (
    <button
      ref={btnRef}
      type="button"
      data-testid="digital-core-mascot"
      data-gaze={gazeTarget}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className={`v3-focus-ring group relative inline-flex h-[62px] w-[62px] shrink-0 cursor-pointer items-center justify-center rounded-full select-none lg:h-[124px] lg:w-[124px] ${className}`}
      style={{ perspective: "540px" }}
    >
      {/* Ambient soft drop shadow beneath optical core */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] translate-y-[18%] rounded-full blur-md transition-transform duration-300 group-hover:scale-105"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, var(--v3-mascot-shadow) 0%, transparent 72%)",
        }}
      />

      {/* Optical focus-lock ripple ring on click / tap */}
      <div
        ref={pulseRingRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full opacity-0"
        style={{
          border: "1.5px solid var(--v3-accent-gold)",
          boxShadow: "0 0 18px var(--v3-mascot-core-b)",
        }}
      />

      {/* 3D tilted optical sphere assembly */}
      <div
        ref={sphereRef}
        aria-hidden="true"
        className="relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        {/* Outer 3D gyroscopic ring with subtle telemetry ticks */}
        <div
          ref={outerGyroRef}
          className="pointer-events-none absolute -inset-[10%] flex items-center justify-center"
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        >
          <svg viewBox="0 0 140 140" className="h-full w-full overflow-visible" fill="none">
            <circle
              cx="70"
              cy="70"
              r="65"
              stroke="var(--v3-mascot-ring)"
              strokeWidth="1.25"
              strokeDasharray="24 6 3 6"
            />
            <circle
              cx="70"
              cy="70"
              r="61"
              stroke="var(--v3-accent-gold)"
              strokeOpacity="0.45"
              strokeWidth="0.8"
              strokeDasharray="2 8"
            />
            {/* Cardinal optical telemetry ticks */}
            <path
              d="M70 1.5V6.5M70 133.5V138.5M1.5 70H6.5M133.5 70H138.5"
              stroke="var(--v3-accent-gold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Inner tilted gyroscopic orbital ring */}
        <div
          ref={innerGyroRef}
          className="pointer-events-none absolute -inset-[2%] flex items-center justify-center"
          style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        >
          <svg viewBox="0 0 128 128" className="h-full w-full overflow-visible" fill="none">
            <circle
              cx="64"
              cy="64"
              r="59"
              stroke="var(--v3-accent-gold)"
              strokeOpacity="0.58"
              strokeWidth="1.2"
              strokeDasharray="36 14 8 14"
            />
            <circle cx="64" cy="5" r="2.1" fill="var(--v3-mascot-core-b)" />
            <circle cx="64" cy="123" r="1.8" fill="var(--v3-mascot-core-a)" />
          </svg>
        </div>

        {/* Frosted refractive glass shell */}
        <div
          className="relative flex h-[84%] w-[84%] items-center justify-center overflow-hidden rounded-full backdrop-blur-md transition-[box-shadow,border-color] duration-200"
          style={{
            backgroundColor: "var(--v3-mascot-shell)",
            border: "1.25px solid var(--v3-mascot-rim)",
            boxShadow:
              "0 10px 26px -6px var(--v3-mascot-shadow), inset 0 2px 6px var(--v3-mascot-rim), inset 0 -6px 14px rgba(74, 127, 193, 0.14)",
          }}
        >
          {/* Luminous Gemini-spectrum iridescent internal core */}
          <div
            ref={coreBlobRef}
            className="pointer-events-none absolute inset-[10%] rounded-full"
            style={{
              background:
                "conic-gradient(from 40deg at 50% 50%, var(--v3-mascot-core-a), var(--v3-mascot-core-b), var(--v3-mascot-core-c), var(--v3-mascot-core-a))",
              opacity: 0.42,
              filter: "blur(7px)",
              willChange: "transform",
            }}
          />

          {/* Soft inner depth halo */}
          <div
            className="pointer-events-none absolute inset-[16%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 34%, var(--v3-mascot-core-b) 0%, var(--v3-mascot-core-a) 44%, transparent 78%)",
              opacity: 0.34,
            }}
          />

          {/* Responsive optical iris / aperture reticle */}
          <div
            ref={irisGroupRef}
            className="relative z-10 flex h-[62%] w-[62%] items-center justify-center"
            style={{ willChange: "transform" }}
          >
            <svg
              ref={apertureSvgRef}
              viewBox="0 0 64 64"
              className="h-full w-full overflow-visible"
              fill="none"
              style={{ willChange: "transform" }}
            >
              <defs>
                <radialGradient id={`core-iris-${uid}`} cx="42%" cy="38%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="32%" stopColor="var(--v3-mascot-core-b)" stopOpacity="0.92" />
                  <stop offset="72%" stopColor="var(--v3-mascot-core-c)" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="var(--v3-mascot-core-a)" stopOpacity="0.95" />
                </radialGradient>
                <linearGradient id={`core-rim-${uid}`} x1="0" y1="0" x2="64" y2="64">
                  <stop offset="0%" stopColor="var(--v3-mascot-core-a)" />
                  <stop offset="50%" stopColor="var(--v3-mascot-core-b)" />
                  <stop offset="100%" stopColor="var(--v3-mascot-core-c)" />
                </linearGradient>
              </defs>

              {/* Outer aperture ring */}
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke={`url(#core-rim-${uid})`}
                strokeWidth="1.6"
                strokeOpacity="0.82"
              />

              {/* Precision optical crosshair ticks */}
              <path
                d="M32 3V9M32 55V61M3 32H9M55 32H61"
                stroke="var(--v3-text)"
                strokeOpacity="0.45"
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              {/* Inner reticle ring */}
              <circle
                cx="32"
                cy="32"
                r="17"
                stroke="var(--v3-mascot-rim)"
                strokeWidth="1.1"
                strokeDasharray="6 4"
              />

              {/* Luminous optical iris lens */}
              <circle
                cx="32"
                cy="32"
                r="10.5"
                fill={`url(#core-iris-${uid})`}
              />

              {/* Crisp dark optical pupil center */}
              <circle
                cx="32"
                cy="32"
                r="4.2"
                fill="#0E121B"
                fillOpacity="0.86"
              />

              {/* Dual optical lens catchlights */}
              <circle cx="28.6" cy="28.4" r="2.2" fill="#FFFFFF" fillOpacity="0.96" />
              <circle cx="35.2" cy="35.1" r="1.05" fill="#FFFFFF" fillOpacity="0.72" />
            </svg>
          </div>

          {/* Specular convex lens reflection arc */}
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            fill="none"
          >
            <path
              d="M22 34C28 19 44 12 62 14"
              stroke="#FFFFFF"
              strokeOpacity="0.78"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="71" cy="17.5" r="1.6" fill="#FFFFFF" fillOpacity="0.65" />
          </svg>
        </div>
      </div>
    </button>
  );
}
