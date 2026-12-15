"use client";

import React, { useState } from "react";

type Currency = "GEL" | "USD";

interface BenchmarkRow {
  title: string;
  gel: string;
  usd: string;
}

const BENCHMARK_COPY = {
  ru: {
    heading: "Ориентиры стоимости",
    subheading:
      "Оцениваем задачу по объёму и исходникам до старта, без навязанных пакетов.",
    ariaToggle: "Переключение валюты",
    rows: [
      {
        title: "Квартира 4–6 комнат (меблировка и свет по вашим фото)",
        gel: "450 ₾",
        usd: "$160",
      },
      {
        title: "Меню ресторана: 8–10 блюд + формат под QR",
        gel: "550 ₾",
        usd: "$200",
      },
      {
        title: "Серия сцен для товара или вина (6–8 кадров)",
        gel: "650 ₾",
        usd: "$240",
      },
    ] as BenchmarkRow[],
    pilotLine:
      "Пилотный тест: 1–2 кадра на вашем материале — 100 ₾ ($35), сумма полностью идёт в зачёт основного проекта.",
  },
  en: {
    heading: "Cost Benchmarks",
    subheading:
      "We scope each project by volume and source inputs before work begins, without rigid tiers.",
    ariaToggle: "Toggle display currency",
    rows: [
      {
        title: "4–6 room apartment (staging & lighting from your photos)",
        gel: "450 ₾",
        usd: "$160",
      },
      {
        title: "Restaurant menu: 8–10 dishes + QR-ready assets",
        gel: "550 ₾",
        usd: "$200",
      },
      {
        title: "Product or wine scene set (6–8 frames)",
        gel: "650 ₾",
        usd: "$240",
      },
    ] as BenchmarkRow[],
    pilotLine:
      "Pilot test: 1–2 frames on your source material — $35 (100 ₾), fully credited toward the main project.",
  },
} as const;

export function AiStudioBenchmarks({
  locale = "ru",
}: {
  locale?: "ru" | "en";
}) {
  const [currency, setCurrency] = useState<Currency>(() =>
    locale === "en" ? "USD" : "GEL"
  );
  const copy = BENCHMARK_COPY[locale];

  return (
    <section
      id="tariffs"
      aria-labelledby="v3-benchmarks-heading"
      className="flex scroll-mt-20 flex-col gap-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-5">
          <h2
            id="v3-benchmarks-heading"
            className="shrink-0 text-2xl leading-tight font-bold tracking-tight text-[var(--v3-text)] md:text-[28px]"
          >
            {copy.heading}
          </h2>
          <p className="text-sm leading-snug text-[var(--v3-text-muted)] md:text-[15px]">
            {copy.subheading}
          </p>
        </div>

        <div
          role="group"
          aria-label={copy.ariaToggle}
          className="inline-flex shrink-0 items-center rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] p-0.5"
        >
          {(["GEL", "USD"] as const).map((code) => {
            const active = currency === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                data-testid={`ai-currency-${code.toLowerCase()}`}
                onClick={() => setCurrency(code)}
                className={`v3-focus-ring cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-colors md:text-sm ${
                  active
                    ? "bg-[#111214] text-[#F7F6F3]"
                    : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                }`}
              >
                {code === "GEL" ? "₾" : "$"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="v3-glass-surface overflow-hidden rounded-[22px] border border-[var(--v3-surface-border)]">
        <ul className="divide-y divide-[var(--v3-surface-border)]">
          {copy.rows.map((row) => (
            <li
              key={row.title}
              className="flex items-center justify-between gap-4 px-4 py-3.5 md:px-6 md:py-4"
            >
              <span className="text-sm leading-snug font-medium text-[var(--v3-text)] md:text-base">
                {row.title}
              </span>
              <span className="shrink-0 text-lg font-bold tabular-nums tracking-tight text-[#D95D39] md:text-xl">
                {currency === "GEL" ? row.gel : row.usd}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p
        data-testid="ai-pilot-note"
        className="rounded-2xl border border-[#D95D39]/25 bg-[#D95D39]/[0.06] px-4 py-3 text-sm leading-relaxed font-medium text-[var(--v3-text)] md:px-5"
      >
        {copy.pilotLine}
      </p>
    </section>
  );
}
