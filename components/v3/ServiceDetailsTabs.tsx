"use client";

import React, { useRef, useState } from "react";

export interface ServiceDetailsTabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function ServiceDetailsTabs({
  tabs,
  defaultTabId,
  locale = "ru",
}: {
  tabs: ServiceDetailsTabItem[];
  defaultTabId?: string;
  locale?: "ru" | "en";
}) {
  const initialId = defaultTabId ?? tabs[0]?.id ?? "";
  const [activeId, setActiveId] = useState<string>(initialId);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) return null;

  const activateAtIndex = (targetIndex: number) => {
    const target = tabs[targetIndex];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[targetIndex]?.focus();
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      activateAtIndex((index + 1) % tabs.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      activateAtIndex((index - 1 + tabs.length) % tabs.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      activateAtIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      activateAtIndex(tabs.length - 1);
    }
  };

  return (
    <div className="flex flex-col">
      <div>
        <div
          role="tablist"
          aria-label={
            locale === "en"
              ? "Additional information"
              : "Дополнительная информация"
          }
          className="v3-glass-surface flex flex-wrap gap-1.5 rounded-2xl p-1.5 sm:inline-flex sm:flex-nowrap sm:rounded-full"
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`v3-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`v3-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`v3-btn-tactile v3-focus-ring cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap sm:px-4 sm:py-2 sm:text-xs ${
                  isActive
                    ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] shadow-xs"
                    : "text-[var(--v3-text-muted)] hover:bg-[var(--v3-pill-bg)] hover:text-[var(--v3-text)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* All panels stay mounted in SSR DOM; inactive panels hidden via CSS + hidden attribute */}
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <div
            key={tab.id}
            role="tabpanel"
            id={`v3-panel-${tab.id}`}
            aria-labelledby={`v3-tab-${tab.id}`}
            hidden={!isActive}
            className={isActive ? "v3-reveal block pt-4" : "hidden"}
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
