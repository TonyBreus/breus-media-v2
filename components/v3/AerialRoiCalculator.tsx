"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Clock, MessageCircle, TrendingUp, Users } from "lucide-react";
import { buildWhatsAppHref } from "@/data/v3/siteMapConfig";

export function AerialRoiCalculator({
  heading,
  subheading,
}: {
  heading: string;
  subheading: string;
}) {
  const [units, setUnits] = useState<number>(4);
  const [savedPerUnit, setSavedPerUnit] = useState<number>(4);
  const [costPerVisit, setCostPerVisit] = useState<number>(80);

  const calc = useMemo(() => {
    const savedVisits = units * savedPerUnit;
    const savedHours = Math.round(savedVisits * 2.5);
    const grossSavings = savedVisits * costPerVisit;
    const shootBudget = units * 250;
    const netEffect = grossSavings - shootBudget;

    return {
      savedVisits,
      savedHours,
      grossSavings,
      shootBudget,
      netEffect,
    };
  }, [units, savedPerUnit, costPerVisit]);

  const formatVisits = (count: number) => {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} выезд`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return `${count} выезда`;
    }
    return `${count} выездов`;
  };

  const effectSummary =
    calc.netEffect >= 0
      ? `чистая выгода +${calc.netEffect} ₾`
      : `экономия на выездах ${calc.grossSavings} ₾`;

  const whatsappTask = `Расчёт окупаемости съёмки недвижимости: ${units} объект(ов), экономия ~${calc.savedVisits} лишних показов (~${calc.savedHours} ч), ${effectSummary}`;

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
            <input
              id="v3-roi-units"
              type="range"
              min={1}
              max={20}
              step={1}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="v3-range mt-3 w-full"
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
                Отсеянных пустых показов на объект
              </label>
              <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                {formatVisits(savedPerUnit)}
              </span>
            </div>
            <input
              id="v3-roi-visits"
              type="range"
              min={1}
              max={8}
              step={1}
              value={savedPerUnit}
              onChange={(e) => setSavedPerUnit(Number(e.target.value))}
              className="v3-range mt-3 w-full"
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
                Время агента и дорога за 1 показ
              </label>
              <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                {costPerVisit} ₾
              </span>
            </div>
            <input
              id="v3-roi-cost"
              type="range"
              min={40}
              max={160}
              step={10}
              value={costPerVisit}
              onChange={(e) => setCostPerVisit(Number(e.target.value))}
              className="v3-range mt-3 w-full"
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
                <Users className="h-3.5 w-3.5 text-[var(--v3-accent-gold-text)]" aria-hidden="true" />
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
                <Clock className="h-3.5 w-3.5 text-[var(--v3-accent-gold-text)]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-2xl font-bold tabular-nums text-[var(--v3-text)]">
                ~{calc.savedHours} ч
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--v3-text-muted)]">
                при 2,5 ч на выезд
              </p>
            </div>
          </div>

          <div className="v3-featured-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--v3-accent-gold-text)]">
              <span>Чистая экономия бюджета</span>
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-3xl font-bold tabular-nums text-[var(--v3-text)]">
              {calc.netEffect >= 0 ? `+${calc.netEffect}` : calc.netEffect} ₾
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--v3-text-muted)] tabular-nums">
              Экономия на выездах: {calc.grossSavings} ₾ · Бюджет съёмки: {calc.shootBudget} ₾
            </p>
          </div>

          <a
            href={buildWhatsAppHref(whatsappTask)}
            target="_blank"
            rel="noopener noreferrer"
            className="v3-btn-tactile v3-focus-ring inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Отправить расчёт в WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
