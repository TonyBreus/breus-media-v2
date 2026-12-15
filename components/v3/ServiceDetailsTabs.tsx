import React from "react";
import { ChevronDown } from "lucide-react";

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
  if (tabs.length === 0) return null;

  return (
    <div
      aria-label={
        locale === "en"
          ? "Additional information"
          : "Дополнительная информация"
      }
      className="flex flex-col gap-3"
    >
      {tabs.map((tab, index) => {
        const isDefaultOpen = defaultTabId
          ? tab.id === defaultTabId
          : index === 0;

        return (
          <details
            key={tab.id}
            id={`v3-panel-${tab.id}`}
            name="service-deep-dive"
            open={isDefaultOpen ? true : undefined}
            className="v3-glass-surface group/accordion rounded-[22px] px-4 py-3.5 md:px-6 md:py-5"
          >
            <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-bold tracking-tight text-[var(--v3-text)] md:text-xl">
              <span>{tab.label}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open/accordion:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-3 border-t border-[var(--v3-surface-border)] pt-3 md:mt-4 md:pt-4">
              {tab.content}
            </div>
          </details>
        );
      })}
    </div>
  );
}
