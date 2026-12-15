"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface AiStudioSubtask {
  id: string;
  title: string;
  description: string;
  href?: string;
}

export interface AiStudioHubItem {
  id: string;
  title: string;
  summary: string;
  leadFormat: string;
  subtasks: AiStudioSubtask[];
}

const HUB_UI_COPY = {
  ru: {
    detailsCta: "Подробнее →",
    discussCta: "Обсудить →",
  },
  en: {
    detailsCta: "Details →",
    discussCta: "Discuss →",
  },
} as const;

export function AiStudioIndustryHub({
  heading,
  hubs,
  locale = "ru",
}: {
  heading: string;
  hubs: AiStudioHubItem[];
  locale?: "ru" | "en";
}) {
  const [activeHubId, setActiveHubId] = useState<string>(hubs[0]?.id ?? "");
  const ui = HUB_UI_COPY[locale];
  const activeHub = hubs.find((h) => h.id === activeHubId) ?? hubs[0];

  const handleDiscuss = (hub: AiStudioHubItem, subtask: AiStudioSubtask) => {
    window.dispatchEvent(
      new CustomEvent("v3-prefill-task", {
        detail: {
          format: hub.leadFormat,
          text: `[${hub.title} · ${subtask.title}] `,
        },
      })
    );
    const target =
      document.getElementById("lead-form") ??
      document.getElementById("contact-form");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderSubtaskAction = (
    hub: AiStudioHubItem,
    subtask: AiStudioSubtask
  ) => {
    const cls =
      "v3-focus-ring mt-3 inline-flex w-fit cursor-pointer items-center text-sm font-semibold text-[#D95D39] transition-opacity hover:opacity-80";
    if (subtask.href) {
      return (
        <Link href={subtask.href} className={cls}>
          {ui.detailsCta}
        </Link>
      );
    }
    return (
      <button
        type="button"
        onClick={() => handleDiscuss(hub, subtask)}
        className={cls}
      >
        {ui.discussCta}
      </button>
    );
  };

  return (
    <section
      aria-labelledby="v3-scenarios-heading"
      className="flex flex-col gap-4"
    >
      <h2
        id="v3-scenarios-heading"
        className="w-full text-2xl leading-tight font-bold tracking-[-0.02em] text-[var(--v3-text)] md:text-[26px] xl:text-[28px]"
      >
        {heading}
      </h2>

      {/* Desktop: 4 Hub Cards in 1 row + Fixed Subtasks Shelf below */}
      <div className="hidden lg:flex lg:flex-col lg:gap-4">
        <div className="grid grid-cols-4 gap-3" role="tablist" aria-label={heading}>
          {hubs.map((hub) => {
            const isActive = hub.id === activeHub?.id;
            return (
              <button
                key={hub.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`ai-hub-tab-${hub.id}`}
                onClick={() => setActiveHubId(hub.id)}
                className={`v3-focus-ring group flex h-full cursor-pointer flex-col justify-between rounded-[20px] border p-4 text-left transition-colors ${
                  isActive
                    ? "border-[#D95D39] bg-[#111214] text-[#F7F6F3]"
                    : "border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)]/90 text-[var(--v3-text)] hover:border-[#D95D39]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-base font-bold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#F7F6F3]"
                          : "text-[var(--v3-text)] group-hover:text-[#D95D39]"
                      }`}
                    >
                      {hub.title}
                    </h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                        isActive
                          ? "bg-[#D95D39] text-[#F7F6F3]"
                          : "bg-[var(--v3-pill-bg)] text-[var(--v3-text-muted)]"
                      }`}
                    >
                      {hub.subtasks.length}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-sm leading-snug ${
                      isActive ? "text-[#F7F6F3]/80" : "text-[var(--v3-text-muted)]"
                    }`}
                  >
                    {hub.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {activeHub ? (
          <div
            role="tabpanel"
            aria-label={activeHub.title}
            className="v3-glass-surface rounded-[22px] border border-[var(--v3-surface-border)] p-4"
          >
            <div
              className={`grid gap-3 ${
                activeHub.subtasks.length === 3 ? "grid-cols-3" : "grid-cols-4"
              }`}
            >
              {activeHub.subtasks.map((sub) => (
                <article
                  key={sub.id}
                  className="flex flex-col justify-between rounded-[16px] border border-[var(--v3-surface-border)] bg-[#F7F6F3]/75 p-4 transition-colors hover:border-[#D95D39]/55"
                >
                  <div>
                    <h4 className="text-[15px] leading-snug font-bold tracking-tight text-[#111214]">
                      {sub.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                      {sub.description}
                    </p>
                  </div>
                  {renderSubtaskAction(activeHub, sub)}
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Mobile (< lg): Native <details> Accordion preserving all 15 subtasks in SSR HTML */}
      <div className="flex flex-col gap-2.5 lg:hidden">
        {hubs.map((hub, idx) => (
          <details
            key={hub.id}
            open={idx === 0}
            className="v3-glass-surface group rounded-[20px] border border-[var(--v3-surface-border)] px-4 py-3.5"
          >
            <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-[var(--v3-text)]">
                    {hub.title}
                  </span>
                  <span className="rounded-full bg-[var(--v3-pill-bg)] px-2 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-text-muted)]">
                    {hub.subtasks.length}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-snug text-[var(--v3-text-muted)]">
                  {hub.summary}
                </p>
              </div>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[var(--v3-surface-border)] pt-3 sm:grid-cols-2">
              {hub.subtasks.map((sub) => (
                <article
                  key={sub.id}
                  className="flex flex-col justify-between rounded-[14px] border border-[var(--v3-surface-border)] bg-[#F7F6F3]/80 p-3.5"
                >
                  <div>
                    <h3 className="text-sm leading-snug font-bold text-[#111214]">
                      {sub.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--v3-text-muted)]">
                      {sub.description}
                    </p>
                  </div>
                  {renderSubtaskAction(hub, sub)}
                </article>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
