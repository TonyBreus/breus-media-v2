"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Clock, TrendingUp, Users } from "lucide-react";

type RoiPackageId = "basic" | "edit";

const ROI_PACKAGES: {
  id: RoiPackageId;
  label: string;
  pill: string;
  price: number;
}[] = [
  {
    id: "basic",
    label: "Базовый вылет",
    pill: "Базовый вылет · 200 ₾",
    price: 200,
  },
  {
    id: "edit",
    label: "Полёт и монтаж",
    pill: "Полёт и монтаж · 350 ₾",
    price: 350,
  },
];

function formatNumber(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function formatVisits(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} выезд`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} выезда`;
  }
  return `${count} выездов`;
}

export function AerialRoiCalculator({
  heading,
  subheading,
}: {
  heading: string;
  subheading: string;
}) {
  const [pkgId, setPkgId] = useState<RoiPackageId>("basic");
  const [units, setUnits] = useState<number>(4);
  const [savedPerUnit, setSavedPerUnit] = useState<number>(4);
  const [costPerVisit, setCostPerVisit] = useState<number>(80);

  const activePkg =
    ROI_PACKAGES.find((item) => item.id === pkgId) ?? ROI_PACKAGES[0];
  const unitPrice = activePkg.price;
  const pkgLabel = activePkg.label;

  const calc = useMemo(() => {
    const savedVisits = units * savedPerUnit;
    const savedHours = savedVisits * 2;
    const grossSavings = savedVisits * costPerVisit;
    const shootBudget = units * unitPrice;
    const netEffect = grossSavings - shootBudget;
    const breakEvenPerUnit = Math.ceil(unitPrice / costPerVisit);

    return {
      savedVisits,
      savedHours,
      grossSavings,
      shootBudget,
      netEffect,
      breakEvenPerUnit,
    };
  }, [units, savedPerUnit, costPerVisit, unitPrice]);

  const handleTransferToForm = () => {
    const text = `Расчёт ROI: ${units} объект(ов), тариф «${pkgLabel}», бюджет ${formatNumber(calc.shootBudget)} ₾, экономия ~${calc.savedHours} ч (${calc.savedVisits} выездов).`;

    window.dispatchEvent(
      new CustomEvent("v3-prefill-task", {
        detail: { text },
      })
    );

    const formEl = document.getElementById("contact-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      const taskInput = document.getElementById(
        "v3-lead-task"
      ) as HTMLTextAreaElement | null;
      taskInput?.focus({ preventScroll: true });
    }, 300);
  };

  return (
    <section
      aria-labelledby="roi-calculator-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[660px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-1 text-xs font-semibold text-[var(--v3-accent-gold-text)]">
            <Calculator className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Модель для риелторов и отделов продаж</span>
          </span>
          <h2
            id="roi-calculator-heading"
            className="mt-2 text-xl font-bold tracking-tight md:text-2xl"
          >
            {heading}
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--v3-text-muted)] sm:text-sm">
          {subheading}
        </p>
      </div>

      <div className="v3-glass-surface grid grid-cols-1 gap-4 rounded-[24px] p-4 sm:p-6 lg:grid-cols-12">
        {/* Controls (7 cols) */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-7">
          {/* Package 2-pill switcher */}
          <div
            role="group"
            aria-label="Выбор тарифа для расчёта"
            className="flex flex-wrap gap-2"
          >
            {ROI_PACKAGES.map((pkg) => {
              const isActive = pkg.id === pkgId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setPkgId(pkg.id)}
                  className={`v3-btn-tactile v3-focus-ring cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tabular-nums transition-colors sm:text-sm ${
                    isActive
                      ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] shadow-xs"
                      : "border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                  }`}
                >
                  {pkg.pill}
                </button>
              );
            })}
          </div>

          {/* Slider 1 */}
          <div className="rounded-2xl border border-[var(--v3-surface-border)] bg-[var(--v3-surface-card)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="v3-roi-units"
                className="text-sm font-semibold text-[var(--v3-text)]"
              >
                Объектов в работе
              </label>
              <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                {units} шт.
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--v3-text-muted)]">
              Квартиры, виллы или участки, которые вы продаёте сейчас
            </p>
            <input
              id="v3-roi-units"
              type="range"
              min={1}
              max={20}
              step={1}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="v3-range mt-2.5 w-full"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-[var(--v3-text-muted)] tabular-nums">
              <span>1</span>
              <span>10</span>
              <span>20</span>
            </div>
          </div>

          {/* Slider 2 */}
          <div className="rounded-2xl border border-[var(--v3-surface-border)] bg-[var(--v3-surface-card)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="v3-roi-visits"
                className="text-sm font-semibold text-[var(--v3-text)]"
              >
                Пустых показов отсеет видео (на 1 объект)
              </label>
              <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                {formatVisits(savedPerUnit)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--v3-text-muted)]">
              Покупатели, которым не подошли район, двор, вид или подъезд
            </p>
            <input
              id="v3-roi-visits"
              type="range"
              min={1}
              max={8}
              step={1}
              value={savedPerUnit}
              onChange={(e) => setSavedPerUnit(Number(e.target.value))}
              className="v3-range mt-2.5 w-full"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-[var(--v3-text-muted)] tabular-nums">
              <span>1</span>
              <span>4</span>
              <span>8</span>
            </div>
          </div>

          {/* Slider 3 */}
          <div className="rounded-2xl border border-[var(--v3-surface-border)] bg-[var(--v3-surface-card)] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="v3-roi-cost"
                className="text-sm font-semibold text-[var(--v3-text)]"
              >
                Стоимость 1 пустого выезда (дорога + время)
              </label>
              <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                {costPerVisit} ₾
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--v3-text-muted)]">
              ~2 ч на выезд в Тбилиси: такси/бензин (~20 ₾) + время агента (~60 ₾)
            </p>
            <input
              id="v3-roi-cost"
              type="range"
              min={40}
              max={160}
              step={10}
              value={costPerVisit}
              onChange={(e) => setCostPerVisit(Number(e.target.value))}
              className="v3-range mt-2.5 w-full"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-[var(--v3-text-muted)] tabular-nums">
              <span>40 ₾</span>
              <span>100 ₾</span>
              <span>160 ₾</span>
            </div>
          </div>
        </div>

        {/* Summary (5 cols) */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[var(--v3-surface-border)] bg-[var(--v3-surface-card)] p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--v3-text-muted)]">
                <span>Меньше поездок</span>
                <Users
                  className="h-3.5 w-3.5 text-[var(--v3-accent-gold-text)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-2xl font-bold tabular-nums text-[var(--v3-text)]">
                {calc.savedVisits}
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--v3-text-muted)]">
                пустых выездов снято
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--v3-surface-border)] bg-[var(--v3-surface-card)] p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--v3-text-muted)]">
                <span>Свободное время</span>
                <Clock
                  className="h-3.5 w-3.5 text-[var(--v3-accent-gold-text)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-2xl font-bold tabular-nums text-[var(--v3-text)]">
                ~{calc.savedHours} ч
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--v3-text-muted)]">
                при 2 ч на выезд
              </p>
            </div>
          </div>

          <div
            data-testid="roi-result-card"
            className="v3-featured-card rounded-2xl p-4"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--v3-accent-gold-text)]">
              <span>
                {calc.netEffect > 0
                  ? "Чистая экономия бюджета"
                  : "Экономия времени"}
              </span>
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-3xl font-bold tabular-nums text-[var(--v3-text)]">
              {calc.netEffect > 0
                ? `+${formatNumber(calc.netEffect)} ₾`
                : `~${calc.savedHours} ч`}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--v3-text-muted)] tabular-nums">
              {calc.netEffect > 0
                ? `Выезды: ${calc.savedVisits} × ${costPerVisit} ₾ = ${formatNumber(calc.grossSavings)} ₾ · Съёмка: ${units} × ${unitPrice} ₾ = ${formatNumber(calc.shootBudget)} ₾`
                : `Съёмка окупается с ${calc.breakEvenPerUnit}-го отсеянного показа на объект · Бюджет: ${units} × ${unitPrice} ₾ = ${formatNumber(calc.shootBudget)} ₾`}
            </p>
          </div>

          <button
            type="button"
            data-testid="roi-transfer-btn"
            onClick={handleTransferToForm}
            className="v3-btn-tactile v3-focus-ring inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] hover:opacity-90"
          >
            <span>Перенести расчёт в заявку ↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
