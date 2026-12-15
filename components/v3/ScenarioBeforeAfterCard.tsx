"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { localizeInternalHref } from "@/data/v3/localeRoutes";
import { buildWhatsAppHref, resolveServiceLink } from "@/data/v3/siteMapConfig";
import type { ServiceScenarioCard } from "@/data/v3/services/types";

export function ScenarioBeforeAfterCard({
  card,
  locale = "ru",
}: {
  card: ServiceScenarioCard;
  locale?: "ru" | "en";
}) {
  const [showBefore, setShowBefore] = useState(false);

  useEffect(() => {
    if (!card.beforeImage) return;
    const img = new window.Image();
    img.decoding = "async";
    img.src = card.beforeImage;
  }, [card.beforeImage]);

  const resolved = card.serviceId
    ? resolveServiceLink(card.serviceId, card.whatsappTask, locale)
    : {
        href: buildWhatsAppHref(card.whatsappTask, locale),
        isReady: false,
        isExternal: true,
      };
  const internalHref = !resolved.isExternal
    ? localizeInternalHref(resolved.href, locale)
    : resolved.href;

  const activeSrc =
    showBefore && card.beforeImage ? card.beforeImage : card.image;
  const activeAlt =
    showBefore && card.beforeImageAlt ? card.beforeImageAlt : card.imageAlt;

  const statusLabel =
    locale === "en"
      ? showBefore
        ? "Before"
        : "After"
      : showBefore
        ? "До"
        : "После";

  const toggleLabel = locale === "en" ? "Before ↔ After" : "До ↔ После";

  const actionClass =
    "v3-focus-ring mt-3 inline-flex w-fit items-center gap-1 text-sm font-semibold text-[var(--v3-accent-gold-text)] transition-opacity hover:opacity-80";

  return (
    <article
      data-testid={`scenario-ba-card-${card.id}`}
      className="v3-glass-surface v3-card-interactive flex flex-col justify-between rounded-[22px] p-3.5"
    >
      <div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[var(--v3-pill-bg)]">
          <img
            src={activeSrc}
            alt={activeAlt}
            className="h-full w-full object-cover transition-transform duration-500"
          />

          <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111214]/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: showBefore ? "#9CA3AF" : "#D95D39",
              }}
              aria-hidden="true"
            />
            <span>{statusLabel}</span>
          </span>

          {card.beforeImage ? (
            <button
              type="button"
              data-testid={`scenario-ba-toggle-${card.id}`}
              aria-pressed={showBefore}
              onClick={() => setShowBefore((prev) => !prev)}
              className="v3-focus-ring v3-btn-tactile absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-[#111214]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm hover:bg-[#111214]"
            >
              {toggleLabel}
            </button>
          ) : null}
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-tight">
          {card.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)] md:text-base">
          {card.description}
        </p>
        {card.resultNote ? (
          <p className="mt-2 text-sm font-semibold text-[var(--v3-text)]/85">
            {card.resultNote}
          </p>
        ) : null}
      </div>

      {resolved.isExternal ? (
        <a
          href={resolved.href}
          target="_blank"
          rel="noopener noreferrer"
          className={actionClass}
        >
          <span>{card.actionLabel}</span>
        </a>
      ) : (
        <Link href={internalHref} className={actionClass}>
          <span>{card.actionLabel}</span>
        </Link>
      )}
    </article>
  );
}
