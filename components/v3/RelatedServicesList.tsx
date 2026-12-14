"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppHref, resolveServiceLink } from "@/data/v3/siteMapConfig";
import { getLocalizedPath } from "@/data/v3/localeRoutes";
import type { ServiceRelatedCard } from "@/data/v3/services/types";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function RelatedCardItem({
  item,
  isClone = false,
  fillHeight = false,
  locale = "ru",
}: {
  item: ServiceRelatedCard;
  isClone?: boolean;
  fillHeight?: boolean;
  locale?: "ru" | "en";
}) {
  const resolved = item.serviceId
    ? resolveServiceLink(item.serviceId, item.whatsappTask, locale)
    : {
        href: buildWhatsAppHref(item.whatsappTask, locale),
        isReady: false,
        isExternal: true,
      };
  const internalHref =
    !resolved.isExternal && locale === "en"
      ? (getLocalizedPath(resolved.href, "en") ?? resolved.href)
      : resolved.href;

  const cls = `v3-glass-surface v3-card-interactive v3-focus-ring group flex items-center gap-3.5 rounded-[20px] px-3.5 py-3 ${
    fillHeight ? "lg:flex-1" : ""
  }`;

  const inner = (
    <>
      <div className="relative h-[72px] w-[88px] shrink-0 overflow-hidden rounded-[14px] bg-[var(--v3-pill-bg)] sm:h-[78px] sm:w-[96px]">
        <Image
          src={item.image}
          alt={isClone ? "" : item.imageAlt}
          fill
          sizes="96px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-[15px] font-bold tracking-tight md:text-base">
            {item.title}
          </h3>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--v3-accent-gold-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[var(--v3-text-muted)] md:text-sm">
          {item.description}
        </p>
      </div>
    </>
  );

  if (resolved.isExternal) {
    return (
      <a
        href={resolved.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isClone ? -1 : undefined}
        aria-hidden={isClone ? "true" : undefined}
        data-testid={isClone ? undefined : `v3-related-card-${item.id}`}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={internalHref}
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone ? "true" : undefined}
      data-testid={isClone ? undefined : `v3-related-card-${item.id}`}
      className={cls}
    >
      {inner}
    </Link>
  );
}

export function RelatedServicesList({
  heading,
  items,
  locale = "ru",
}: {
  heading: string;
  items: ServiceRelatedCard[];
  locale?: "ru" | "en";
}) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  if (items.length === 0) return null;

  const shouldCycle = items.length > 4 && !prefersReducedMotion;
  const cycleDurationSec = Math.max(20, items.length * 4.5);

  return (
    <div
      data-testid="v3-related-services"
      data-scroll-mode={shouldCycle ? "cyclic" : "static"}
      className="flex h-full w-full flex-col gap-3"
    >
      <h2 className="px-1 text-lg font-bold tracking-tight md:text-xl">
        {heading}
      </h2>

      {shouldCycle ? (
        <div
          style={
            {
              "--v3-related-duration": `${cycleDurationSec}s`,
            } as React.CSSProperties
          }
          className="v3-related-marquee-viewport relative flex-1 overflow-hidden max-h-[540px]"
        >
          <div className="v3-related-marquee-track flex flex-col">
            <div className="flex flex-col gap-2.5 pb-2.5">
              {items.map((item) => (
                <RelatedCardItem key={item.id} item={item} locale={locale} />
              ))}
            </div>
            <div className="flex flex-col gap-2.5 pb-2.5" aria-hidden="true">
              {items.map((item) => (
                <RelatedCardItem
                  key={`${item.id}-clone`}
                  item={item}
                  isClone
                  locale={locale}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-2.5">
          {items.map((item) => (
            <RelatedCardItem
              key={item.id}
              item={item}
              fillHeight={items.length <= 4}
              locale={locale}
            />
          ))}
        </div>
      )}
    </div>
  );
}
