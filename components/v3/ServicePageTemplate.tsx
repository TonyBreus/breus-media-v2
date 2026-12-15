import React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MessageCircle } from "lucide-react";
import {
  V3_CONTACTS,
  buildWhatsAppHref,
  resolveServiceLink,
} from "@/data/v3/siteMapConfig";
import { localizeInternalHref } from "@/data/v3/localeRoutes";
import type { ServicePageData } from "@/data/v3/services/types";
import { AerialHeroCarousel } from "./AerialHeroCarousel";
import { AerialRoiCalculator } from "./AerialRoiCalculator";
import { RelatedServicesList } from "./RelatedServicesList";
import { ScenarioBeforeAfterCard } from "./ScenarioBeforeAfterCard";
import {
  ServiceDetailsTabs,
  type ServiceDetailsTabItem,
} from "./ServiceDetailsTabs";
import { ServiceLeadForm } from "./ServiceLeadForm";

const UI_COPY = {
  ru: {
    breadcrumbsAria: "Хлебные крошки",
    factsAria: "Ключевые параметры",
    proofStatsAria: "Исследования и статистика эффективности",
    detailsAria: "Подробности и ответы на вопросы",
    leadSectionAria: "Заявка и смежные услуги",
    tabRoi: "Калькулятор ROI",
    tabProcess: "Этапы работы",
    tabReferencesRealEstate: "Регламент и районы",
    tabReferencesDefault: "Регламент и форматы",
    footerLocation: "Тбилиси, Грузия",
  },
  en: {
    breadcrumbsAria: "Breadcrumbs",
    factsAria: "Key parameters",
    proofStatsAria: "Research and performance benchmarks",
    detailsAria: "Details and FAQ",
    leadSectionAria: "Request form and related services",
    tabRoi: "ROI Calculator",
    tabProcess: "Process",
    tabReferencesRealEstate: "Regulations & Districts",
    tabReferencesDefault: "Regulations & Formats",
    footerLocation: "Tbilisi, Georgia",
  },
} as const;

function splitProofMetric(metric: string): {
  badge: string | null;
  rest: string;
} {
  const match = metric.trim().match(/^([+×]?\d+%?[×x]?|[×x]\d+)\s+(.+)$/);
  if (!match) {
    return { badge: null, rest: metric };
  }
  return { badge: match[1], rest: match[2] };
}

export function ServicePageTemplate({
  data,
  locale = "ru",
  heroVisualSlot,
  tariffsSlot,
  scenariosSlot,
  afterTariffsSlot,
}: {
  data: ServicePageData;
  locale?: "ru" | "en";
  heroVisualSlot?: React.ReactNode;
  tariffsSlot?: React.ReactNode;
  scenariosSlot?: React.ReactNode;
  afterTariffsSlot?: React.ReactNode;
}) {
  const ui = UI_COPY[locale];
  const scenarioGridClass =
    data.scenarios.columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 md:grid-cols-3";

  const referencesTabLabel =
    data.id === "ai-studio"
      ? data.underwater.heading
      : data.id === "aerial-real-estate"
        ? ui.tabReferencesRealEstate
        : ui.tabReferencesDefault;

  const detailTabs: ServiceDetailsTabItem[] = [
    ...(data.interactiveSlot?.kind === "roi-calculator"
      ? [
          {
            id: "roi",
            label: ui.tabRoi,
            content: (
              <AerialRoiCalculator
                heading={data.interactiveSlot.heading}
                subheading={data.interactiveSlot.subheading}
                locale={locale}
              />
            ),
          },
        ]
      : []),
    {
      id: "process",
      label: ui.tabProcess,
      content: (
        <section
          aria-labelledby="v3-process-heading"
          className="flex flex-col gap-4"
        >
          <h2 id="v3-process-heading" className="sr-only">
            {data.process.heading}
          </h2>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:gap-3.5 lg:grid-cols-4">
            {data.process.steps.map((step) => (
              <div
                key={step.num}
                className="v3-glass-surface v3-card-interactive flex flex-col gap-1.5 rounded-[22px] p-3.5 md:gap-2 md:p-5"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--v3-accent-gold-soft)]/35 px-2 py-0.5 text-xs font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                    {step.num}
                  </span>
                  <h3 className="text-[15px] leading-snug font-bold tracking-tight md:text-base">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[var(--v3-text-muted)] md:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ),
    },
    ...(data.captureZones && data.captureZones.items.length > 0
      ? [
          {
            id: "capture-zones",
            label: data.captureZones.heading,
            content: (
              <section
                aria-labelledby="v3-capture-zones-heading"
                className="flex flex-col gap-3"
              >
                <h2 id="v3-capture-zones-heading" className="sr-only">
                  {data.captureZones.heading}
                </h2>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {data.captureZones.items.map((item) => (
                    <article
                      key={item.venueType}
                      className="flex flex-col gap-1.5 rounded-[18px] border border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)]/90 p-4"
                    >
                      <h3 className="text-base font-bold tracking-tight text-[var(--v3-text)]">
                        {item.venueType}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
                        {item.zones}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ),
          },
        ]
      : []),
    {
      id: "references",
      label: referencesTabLabel,
      content: (
        <section
          aria-labelledby="v3-references-heading"
          className="flex flex-col gap-4"
        >
          <div>
            <h2
              id="v3-references-heading"
              className="text-xl font-bold tracking-tight md:text-2xl"
            >
              {data.underwater.heading}
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[17px]">
              {data.underwater.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {data.underwater.references.map((ref) => (
              <details
                key={ref.id}
                className="v3-glass-surface group rounded-[20px] px-5 py-4"
              >
                <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-[var(--v3-text)]">
                  <span>{ref.title}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="mt-3 space-y-3 border-t border-[var(--v3-surface-border)] pt-3 text-base leading-relaxed text-[var(--v3-text-muted)]">
                  <p>{ref.summary}</p>
                  {ref.bullets ? (
                    <ul className="space-y-2">
                      {ref.bullets.map((bullet) => (
                        <li key={bullet}>• {bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {ref.tags ? (
                    <ul
                      data-testid="aerial-directions-tags"
                      className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2"
                    >
                      {ref.tags.map((tag) => (
                        <li key={tag}>
                          <span className="inline-flex w-full items-center rounded-xl border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3.5 py-2 text-sm font-semibold text-[var(--v3-text)]">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {ref.links ? (
                    <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                      {ref.links.map((item) => {
                        const resolved = item.serviceId
                          ? resolveServiceLink(
                              item.serviceId,
                              item.whatsappTask ?? item.label,
                              locale
                            )
                          : {
                              href: buildWhatsAppHref(
                                item.whatsappTask ?? item.label,
                                locale
                              ),
                              isReady: false,
                              isExternal: true,
                            };
                        const internalHref = !resolved.isExternal
                          ? localizeInternalHref(resolved.href, locale)
                          : resolved.href;
                        const cls =
                          "v3-btn-tactile v3-focus-ring inline-flex items-center justify-between gap-2 rounded-xl bg-[var(--v3-pill-bg)] px-3 py-2 text-xs font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]";
                        return (
                          <li key={item.label}>
                            {resolved.isExternal ? (
                              <a
                                href={resolved.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cls}
                              >
                                <span>{item.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                            ) : (
                              <Link href={internalHref} className={cls}>
                                <span>{item.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </section>
      ),
    },
    {
      id: "faq",
      label: `FAQ (${data.underwater.faq.length})`,
      content: (
        <section
          aria-labelledby="v3-faq-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="v3-faq-heading"
            className="text-xl font-bold tracking-tight md:text-2xl"
          >
            {data.underwater.faqHeading}
          </h2>

          <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-2">
            {data.underwater.faq.map((item) => (
              <details
                key={item.question}
                className="v3-glass-surface group rounded-[20px] px-5 py-4"
              >
                <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-[var(--v3-text)]">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-[var(--v3-surface-border)] pt-3 text-base leading-relaxed text-[var(--v3-text-muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      ),
    },
  ];

  return (
    <main
      data-v3-skin={
        data.id === "aerial" ||
        data.id === "tours-360" ||
        data.id === "ai-studio"
          ? "aerial"
          : undefined
      }
      className="pt-[52px] pb-20 text-base leading-relaxed md:pt-[68px] md:pb-20 md:text-[17px]"
    >
      {/* 1. Compact Intro Hero */}
      <section className="mx-auto w-full max-w-[1320px] px-6 pt-4 pb-5 lg:px-10 md:pt-4 md:pb-5">
        <nav
          aria-label={ui.breadcrumbsAria}
          className="mb-2.5 flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--v3-text-muted)]"
        >
          {data.breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="v3-focus-ring rounded-full px-1 py-0.5 transition-colors hover:text-[var(--v3-text)]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[var(--v3-text)]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="flex flex-col items-start gap-3.5 lg:col-span-6">
            <h1 className="text-[32px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[42px] lg:text-[48px]">
              {data.hero.title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[18px]">
              {data.hero.subtitle}
            </p>
            {data.hero.primaryCtaLabel || data.hero.anchorCtaLabel ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {data.hero.primaryCtaLabel ? (
                  <a
                    href={buildWhatsAppHref(data.hero.primaryWhatsappTask, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-btn-tactile v3-focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] hover:opacity-90 md:text-base"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{data.hero.primaryCtaLabel}</span>
                  </a>
                ) : null}

                {data.hero.anchorCtaLabel ? (
                  <a
                    href="#tariffs"
                    data-testid="aerial-hero-tariffs-cta"
                    className={`v3-btn-tactile v3-focus-ring inline-flex min-h-[48px] items-center rounded-full px-6 py-3 text-sm font-semibold md:text-base ${
                      data.hero.primaryCtaLabel
                        ? "border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                        : "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] shadow-sm hover:opacity-90"
                    }`}
                  >
                    {data.hero.anchorCtaLabel}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            {heroVisualSlot ? (
              <div className="aspect-[16/9] overflow-hidden rounded-[24px] border border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)] shadow-[var(--v3-glass-shadow)]">
                {heroVisualSlot}
              </div>
            ) : data.heroSlides && data.heroSlides.length > 0 ? (
              <AerialHeroCarousel slides={data.heroSlides} locale={locale} />
            ) : (
              <div className="aspect-[16/9] overflow-hidden rounded-[24px] border border-[var(--v3-surface-border)] shadow-[var(--v3-glass-shadow)]">
                <img
                  src={data.hero.image}
                  alt={data.hero.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Ultra-compact 4-Fact Trust Strip (omitted when facts array is empty) */}
      {data.facts.length > 0 ? (
        <section
          aria-label={ui.factsAria}
          style={{
            backgroundColor: "var(--v3-strip-bg)",
            color: "var(--v3-strip-text)",
          }}
          className="w-full py-3.5"
        >
          <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-x-5 gap-y-1.5 px-6 lg:px-10">
            {data.facts.map((fact, idx) => (
              <React.Fragment key={fact.label}>
                {idx > 0 ? (
                  <span className="hidden opacity-40 md:inline" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                <span className="text-xs font-semibold tracking-wide sm:text-sm">
                  {fact.label}
                </span>
              </React.Fragment>
            ))}
          </div>
        </section>
      ) : null}

      <div
        className={`mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-6 md:gap-10 lg:px-10 ${
          data.facts.length > 0 ? "pt-7 md:pt-8" : "pt-2 md:pt-2"
        }`}
      >
        {/* 3. Priority Tariffs & Add-ons — IMMEDIATELY after Hero + Fact Strip */}
        {tariffsSlot ?? (
          <section
            id="tariffs"
            aria-labelledby="v3-tariffs-heading"
          className="flex scroll-mt-20 flex-col gap-3"
        >
          <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
            <h2
              id="v3-tariffs-heading"
              className="shrink-0 text-2xl leading-tight font-bold tracking-tight md:text-[28px]"
            >
              {data.tariffs.heading}
            </h2>
            <p className="text-sm leading-snug text-[var(--v3-text-muted)] md:text-[15px]">
              {data.tariffs.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {data.tariffs.plans.map((plan) => (
              <article
                key={plan.id}
                className={`v3-card-interactive flex h-full flex-col justify-between gap-3 rounded-[22px] p-4 md:gap-3.5 md:p-5 ${
                  plan.featured ? "v3-featured-card" : "v3-glass-surface"
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold tracking-tight md:text-[19px]">
                        {plan.title}
                      </h3>
                      {plan.badge ? (
                        <span className="inline-flex items-center rounded-full border border-[var(--v3-surface-border-strong)] bg-[var(--v3-accent-gold-soft)]/35 px-2 py-0.5 text-[11px] font-semibold text-[var(--v3-accent-gold-text)]">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="shrink-0 whitespace-nowrap text-[22px] leading-none font-bold tracking-tight tabular-nums sm:text-[26px]">
                      {plan.price}
                    </p>
                  </div>
                  {plan.features && plan.features.length > 0 ? (
                    <>
                      <p className="mt-1 text-sm leading-snug font-medium text-[var(--v3-text-muted)]">
                        {plan.description}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-snug text-[var(--v3-text)]/85">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--v3-accent-gold-text)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-1 text-[15px] leading-[1.48] text-[var(--v3-text-muted)]">
                      {plan.description}
                    </p>
                  )}
                </div>

                <a
                  href={buildWhatsAppHref(plan.whatsappTask, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`aerial-tariff-cta-${plan.id}`}
                  className={`v3-btn-tactile v3-focus-ring mt-auto inline-flex min-h-[42px] items-center justify-center rounded-full px-5 py-2 text-sm font-semibold hover:opacity-90 md:text-[15px] ${
                    plan.featured
                      ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)]"
                      : "border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            ))}
          </div>

          {data.tariffs.baseIncludedLine ? (
            <p
              data-testid="tariffs-base-included"
              className="text-center text-xs leading-relaxed text-[var(--v3-text-muted)] md:text-sm"
            >
              {data.tariffs.baseIncludedLine}
            </p>
          ) : null}

          <p
            data-testid="aerial-tariffs-addons"
            className="text-center text-sm font-medium text-[var(--v3-text-muted)] tabular-nums md:text-[15px]"
          >
            {data.tariffs.addonsLine}
          </p>
        </section>
        )}

        {afterTariffsSlot ?? null}

        {data.proofStats && data.proofStats.length > 0 ? (
          <section
            data-testid="service-proof-stats"
            aria-label={ui.proofStatsAria}
            className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-4"
          >
            {data.proofStats.map((stat) => {
              const { badge, rest } = splitProofMetric(stat.metric);
              return (
                <article
                  key={stat.category}
                  className="flex items-start gap-3 rounded-[18px] border border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)]/90 p-3.5 md:flex-col md:gap-2 md:rounded-[20px] md:p-5"
                >
                  {badge ? (
                    <>
                      <div className="min-w-[66px] shrink-0 rounded-xl border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-2.5 py-2 text-center text-lg leading-none font-bold tabular-nums text-[var(--v3-text)] md:hidden">
                        {badge}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1 md:hidden">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--v3-accent-gold-text)]">
                            {stat.category}
                          </span>
                          <span className="shrink-0 text-right text-[11px] italic text-[var(--v3-text-muted)]/85">
                            {stat.source}
                          </span>
                        </div>
                        <p className="text-[15px] leading-snug font-bold tracking-tight text-[var(--v3-text)]">
                          {rest}
                        </p>
                        <p className="text-[13px] leading-snug text-[var(--v3-text-muted)]">
                          {stat.description}
                        </p>
                      </div>
                      <div className="hidden md:flex md:h-full md:flex-col md:gap-2">
                        <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--v3-accent-gold-text)]">
                          {stat.category}
                        </span>
                        <p className="text-xl leading-snug font-bold tracking-tight tabular-nums text-[var(--v3-text)] md:text-[22px]">
                          {stat.metric}
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
                          {stat.description}
                        </p>
                        <p className="mt-auto pt-1 text-xs italic text-[var(--v3-text-muted)]/85">
                          {stat.source}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full flex-col gap-2">
                      <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--v3-accent-gold-text)]">
                        {stat.category}
                      </span>
                      <p className="text-xl leading-snug font-bold tracking-tight tabular-nums text-[var(--v3-text)] md:text-[22px]">
                        {stat.metric}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
                        {stat.description}
                      </p>
                      <p className="mt-auto pt-1 text-xs italic text-[var(--v3-text-muted)]/85">
                        {stat.source}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        ) : null}

        {/* 4. Compact Scenarios */}
        {scenariosSlot ?? (
          <section
            aria-labelledby="v3-scenarios-heading"
          className="flex flex-col gap-4"
        >
          <div className="w-full">
            <h2
              id="v3-scenarios-heading"
              className="w-full text-2xl leading-tight font-bold tracking-[-0.02em] md:text-[26px] xl:text-[28px]"
            >
              {data.scenarios.heading}
            </h2>
            {data.scenarios.subheading ? (
              <p className="mt-1.5 text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[17px]">
                {data.scenarios.subheading}
              </p>
            ) : null}
          </div>

          <div className={`grid gap-4 ${scenarioGridClass}`}>
            {data.scenarios.items.map((card) => {
              if (card.beforeImage) {
                return (
                  <ScenarioBeforeAfterCard
                    key={card.id}
                    card={card}
                    locale={locale}
                  />
                );
              }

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

              const inner = (
                <>
                  <div>
                    <div className="aspect-[16/10] overflow-hidden rounded-[14px] bg-[var(--v3-pill-bg)]">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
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
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--v3-accent-gold-text)]">
                    <span>{card.actionLabel}</span>
                  </span>
                </>
              );

              const cardClass =
                "v3-glass-surface v3-card-interactive v3-focus-ring group flex flex-col justify-between rounded-[22px] p-3.5";

              return resolved.isExternal ? (
                <a
                  key={card.id}
                  href={resolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {inner}
                </a>
              ) : (
                <Link key={card.id} href={internalHref} className={cardClass}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>
        )}

        {data.answerCapsules && data.answerCapsules.length > 0 ? (
          <section
            data-testid="service-answer-capsules"
            aria-labelledby={
              data.answerCapsulesTitle
                ? "v3-answer-capsules-heading"
                : undefined
            }
            className="flex flex-col gap-4"
          >
            {data.answerCapsulesTitle ? (
              <h2
                id="v3-answer-capsules-heading"
                className="text-2xl leading-tight font-bold tracking-tight md:text-[26px]"
              >
                {data.answerCapsulesTitle}
              </h2>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {data.answerCapsules.map((item) => (
                <article
                  key={item.question}
                  className="flex flex-col gap-2 rounded-[20px] border border-[var(--v3-surface-border)] bg-[var(--v3-bg-elevated)]/90 p-5"
                >
                  <h3 className="text-base font-bold tracking-tight text-[var(--v3-text)] md:text-[17px]">
                    {item.question}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--v3-text-muted)] md:text-[15px]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* 5. Compact Tabbed Workspace (100% SSR HTML) */}
        <section aria-label={ui.detailsAria}>
          <ServiceDetailsTabs tabs={detailTabs} locale={locale} />
        </section>

        {/* 6. Bottom Lead Form + 4 Compact Related Service Cards */}
        <section
          id="lead-form"
          aria-label={ui.leadSectionAria}
          className="grid scroll-mt-24 grid-cols-1 items-stretch gap-5 lg:grid-cols-12"
        >
          <div className="flex lg:col-span-7 [&>*]:w-full">
            <ServiceLeadForm
              heading={data.leadForm.heading}
              subheading={data.leadForm.subheading}
              defaultTask={data.leadForm.defaultTask}
              taskPlaceholder={data.leadForm.taskPlaceholder}
              formatOptions={data.leadForm.formatOptions}
              singleAction={data.leadForm.singleAction}
              locale={locale}
            />
          </div>

          <div className="flex lg:col-span-5">
            <RelatedServicesList
              heading={data.related.heading}
              items={data.related.items}
              locale={locale}
            />
          </div>
        </section>

        {/* 7. Concise Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--v3-surface-border)] pt-5 text-xs text-[var(--v3-text-muted)]">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/v3-preview"
              className="v3-focus-ring font-semibold text-[var(--v3-text)] hover:opacity-75"
            >
              BREUS MEDIA
            </Link>
            <span aria-hidden="true">·</span>
            <span>{ui.footerLocation}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-medium">
            <a
              href={V3_CONTACTS.phoneHref}
              className="v3-focus-ring tabular-nums transition-colors hover:text-[var(--v3-text)]"
            >
              {V3_CONTACTS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppHref(data.leadForm.defaultTask, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-focus-ring transition-colors hover:text-[var(--v3-text)]"
            >
              WhatsApp
            </a>
            <a
              href={V3_CONTACTS.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-focus-ring transition-colors hover:text-[var(--v3-text)]"
            >
              Telegram
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
