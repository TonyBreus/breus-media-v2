"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { AerialHeroSlide } from "@/data/v3/aerialHeroSlides";

const AUTOPLAY_INTERVAL_MS = 4500;
const SWIPE_THRESHOLD_PX = 40;

export function AerialHeroCarousel({
  slides,
  locale = "ru",
}: {
  slides: AerialHeroSlide[];
  locale?: "ru" | "en";
}) {
  const [{ activeIndex, prevIndex }, setSlideState] = useState<{
    activeIndex: number;
    prevIndex: number | null;
  }>({ activeIndex: 0, prevIndex: null });
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const nextIndex = count > 1 ? (activeIndex + 1) % count : -1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const goToIndex = useCallback(
    (next: number) => {
      if (count <= 0) return;
      const normalized = ((next % count) + count) % count;
      setSlideState((prev) =>
        prev.activeIndex === normalized
          ? prev
          : { activeIndex: normalized, prevIndex: prev.activeIndex }
      );
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideState((prev) => ({
        activeIndex: (prev.activeIndex + 1) % count,
        prevIndex: prev.activeIndex,
      }));
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReduced]);

  if (count === 0) return null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || count <= 1) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      goToIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <div
      data-testid="aerial-hero-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={
        locale === "en"
          ? "Aerial filming examples in Georgia"
          : "Примеры аэросъёмки в Грузии"
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)] shadow-[var(--v3-glass-shadow)] select-none"
    >
      {slides.map((slide, idx) => {
        const shouldMount =
          idx === activeIndex || idx === prevIndex || idx === nextIndex;
        if (!shouldMount) return null;
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? "z-10 opacity-100" : "z-0 pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Subtle bottom scrim for dot legibility */}
      {count > 1 ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-16 bg-gradient-to-t from-black/45 to-transparent"
          />
          <div
            role="tablist"
            aria-label={
              locale === "en"
                ? "Aerial filming slide controls"
                : "Переключение кадров аэросъёмки"
            }
            className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-1.5"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={
                    locale === "en"
                      ? `Slide ${idx + 1}: ${slide.alt}`
                      : `Слайд ${idx + 1}: ${slide.alt}`
                  }
                  data-testid={`aerial-carousel-dot-${idx}`}
                  onClick={() => goToIndex(idx)}
                  className={`v3-focus-ring cursor-pointer rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2 w-6 bg-white shadow-sm"
                      : "h-2 w-2 bg-white/55 hover:bg-white/85"
                  }`}
                />
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
