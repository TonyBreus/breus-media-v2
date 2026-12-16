import React from "react";
import Image from "next/image";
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

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {data.process.steps.map((step) => (
              <div
                key={step.num}
                className="v3-surface-tone flex flex-col gap-2 rounded-[var(--v3-radius-card)] p-5 md:p-6"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--v3-bg)] px-2 py-0.5 text-[12px] font-bold tabular-nums text-[var(--v3-text-muted)]">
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
                      className="v3-surface-tone flex flex-col gap-1.5 rounded-[var(--v3-radius-card)] p-5 md:p-6"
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
          className="flex flex-col gap-6 md:gap-8"
        >
          <div>
            <h2
              id="v3-references-heading"
              className="text-[22px] leading-[1.2] font-bold tracking-[-0.016em] md:text-[24px]"
            >
              {data.underwater.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.55] text-[var(--v3-text-muted)] md:text-[17px]">
              {data.underwater.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-2 md:grid-cols-2 md:gap-3">
            {data.underwater.references.map((ref) => (
              <details
                key={ref.id}
                className="v3-surface-tone v3-accordion group rounded-[var(--v3-radius-card)]"
              >
                <summary className="v3-focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-[inherit] px-5 py-4 text-[16px] leading-[1.4] font-semibold text-[var(--v3-text)] transition-colors duration-150 hover:bg-[var(--v3-surface-2)]">
                  <span>{ref.title}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="space-y-3 px-5 pb-5 pt-0 text-base leading-relaxed text-[var(--v3-text-muted)]">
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
                          <span className="inline-flex min-h-11 w-full items-center rounded-xl bg-[var(--v3-bg)] px-3.5 py-2 text-sm font-semibold text-[var(--v3-text)]">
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
                          "v3-btn-tactile v3-focus-ring inline-flex min-h-12 items-center justify-between gap-2 rounded-xl bg-[var(--v3-pill-bg)] px-4 py-2 text-[14px] font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]";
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
          className="flex flex-col gap-6 md:gap-8"
        >
          <h2
            id="v3-faq-heading"
            className="text-[22px] leading-[1.2] font-bold tracking-[-0.016em] md:text-[24px]"
          >
            {data.underwater.faqHeading}
          </h2>

          <div className="grid grid-cols-1 items-start gap-2 md:gap-3 lg:grid-cols-2">
            {data.underwater.faq.map((item) => (
              <details
                key={item.question}
                className="v3-surface-tone v3-accordion group rounded-[var(--v3-radius-card)]"
              >
                <summary className="v3-focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-[inherit] px-5 py-4 text-[16px] leading-[1.4] font-semibold text-[var(--v3-text)] transition-colors duration-150 hover:bg-[var(--v3-surface-2)]">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 pt-0 text-base leading-relaxed text-[var(--v3-text-muted)]">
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
      className="pt-[52px] pb-24 text-base leading-relaxed md:pt-[68px] md:pb-32 md:text-[17px]"
    >
      {/* 1. Compact Intro Hero */}
      <section className="mx-auto w-full max-w-[1320px] px-5 pt-4 pb-10 sm:px-6 md:pt-6 md:pb-14 lg:px-10">
        <nav
          aria-label={ui.breadcrumbsAria}
          className="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-[0.005em] text-[var(--v3-text-muted)]"
        >
          {data.breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {crumb.href ? (
                <Link
                  href={localizeInternalHref(crumb.href, locale)}
                  className="v3-focus-ring inline-flex min-h-8 items-center rounded-full px-1 py-0.5 transition-colors hover:text-[var(--v3-text)]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[var(--v3-text)]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <h1 className="text-[34px] leading-[1.1] font-bold tracking-[-0.022em] sm:text-[44px] sm:leading-[1.07] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-0.03em]">
              {data.hero.title}
            </h1>
            <p className="max-w-[34rem] text-[17px] leading-[1.55] text-[var(--v3-text-muted)] md:text-[19px] md:leading-[1.5]">
              {data.hero.subtitle}
            </p>
            {data.hero.primaryCtaLabel || data.hero.anchorCtaLabel ? (
              <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                {data.hero.primaryCtaLabel ? (
                  <a
                    href={buildWhatsAppHref(data.hero.primaryWhatsappTask, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-btn-tactile v3-focus-ring inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--v3-cta-bg)] px-7 py-2.5 text-sm font-semibold text-[var(--v3-cta-text)] hover:bg-[var(--v3-cta-bg-hover)] sm:w-auto md:min-h-[48px] md:text-base"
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
                    className={`v3-btn-tactile v3-focus-ring inline-flex min-h-[52px] w-full items-center justify-center rounded-full px-7 py-3 text-sm font-semibold sm:w-auto md:min-h-[48px] md:text-base ${
                      data.hero.primaryCtaLabel
                        ? "bg-[var(--v3-surface-1)] text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)]"
                        : "bg-[var(--v3-cta-bg)] text-[var(--v3-cta-text)] hover:bg-[var(--v3-cta-bg-hover)]"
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
              <div className="aspect-[16/9] overflow-hidden rounded-[var(--v3-radius-media)] bg-[var(--v3-bg-elevated)] shadow-[var(--v3-glass-shadow)]">
                {heroVisualSlot}
              </div>
            ) : data.heroSlides && data.heroSlides.length > 0 ? (
              <AerialHeroCarousel slides={data.heroSlides} locale={locale} />
            ) : (
              <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--v3-radius-media)] bg-[var(--v3-bg-elevated)] shadow-[var(--v3-glass-shadow)]">
                <Image
                  src={data.hero.image}
                  alt={data.hero.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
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
                <span className="text-[13px] font-semibold tracking-[0.01em] sm:text-sm">
                  {fact.label}
                </span>
              </React.Fragment>
            ))}
          </div>
        </section>
      ) : null}

      <div
        className={`mx-auto flex w-full max-w-[1320px] flex-col gap-14 px-5 sm:px-6 md:gap-[72px] lg:gap-24 lg:px-10 ${
          data.facts.length > 0 ? "pt-12 md:pt-16" : "pt-4 md:pt-6"
        }`}
      >
        {/* 3. Priority Tariffs & Add-ons — IMMEDIATELY after Hero + Fact Strip */}
        {tariffsSlot ?? (
          <section
            id="tariffs"
            aria-labelledby="v3-tariffs-heading"
            className="flex scroll-mt-20 flex-col gap-6 md:gap-8"
          >
          <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
            <h2
              id="v3-tariffs-heading"
              className="shrink-0 text-[26px] leading-[1.15] font-bold tracking-[-0.02em] md:text-[32px] md:tracking-[-0.024em]"
            >
              {data.tariffs.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.55] text-[var(--v3-text-muted)] md:text-[17px] lg:mt-0">
              {data.tariffs.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-3 md:gap-5">
            {data.tariffs.plans.map((plan) => (
              <article
                key={plan.id}
                className={`flex h-full flex-col justify-between gap-5 rounded-[var(--v3-radius-card)] p-5 md:p-7 ${
                  plan.featured ? "v3-surface-raised" : "v3-surface-tone"
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-col items-start gap-1.5 xl:flex-row xl:items-baseline xl:justify-between xl:gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h3 className="text-[18px] leading-[1.3] font-semibold tracking-[-0.012em] md:text-[20px]">
                        {plan.title}
                      </h3>
                      {plan.badge ? (
                        <span className="inline-flex items-center rounded-full bg-[var(--v3-text)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] text-[var(--v3-bg)]">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`whitespace-nowrap text-[24px] leading-none font-bold tracking-[-0.02em] tabular-nums sm:text-[28px] xl:shrink-0 ${
                        plan.featured ? "text-[var(--v3-accent-figure)]" : ""
                      }`}
                    >
                      {plan.price}
                    </p>
                  </div>
                  {plan.features && plan.features.length > 0 ? (
                    <>
                      <p className="mt-1 text-[15px] leading-[1.55] font-medium text-[var(--v3-text-muted)]">
                        {plan.description}
                      </p>
                      <ul className="mt-3 space-y-2 text-[15px] leading-[1.5] text-[var(--v3-text)]/85">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[var(--v3-text)]/35"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="mt-1 text-[15px] leading-[1.55] text-[var(--v3-text-muted)]">
                      {plan.description}
                    </p>
                  )}
                </div>

                <a
                  href={buildWhatsAppHref(plan.whatsappTask, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`aerial-tariff-cta-${plan.id}`}
                  className={`v3-btn-tactile v3-focus-ring mt-auto inline-flex min-h-12 items-center justify-center rounded-full px-5 py-2.5 text-[15px] font-semibold ${
                    plan.featured
                      ? "bg-[var(--v3-cta-bg)] text-[var(--v3-cta-text)] hover:bg-[var(--v3-cta-bg-hover)]"
                      : "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] hover:bg-[var(--v3-btn-primary-hover)]"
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
              className="mt-1 text-center text-[14px] leading-[1.55] text-[var(--v3-text-muted)] md:text-[15px]"
            >
              {data.tariffs.baseIncludedLine}
            </p>
          ) : null}

          <p
            data-testid="aerial-tariffs-addons"
            className="mt-1 text-center text-[14px] leading-[1.55] font-medium text-[var(--v3-text-muted)] tabular-nums md:text-[15px]"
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
            className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5"
          >
            {data.proofStats.map((stat) => {
              const { badge, rest } = splitProofMetric(stat.metric);
              return (
                <article
                  key={stat.category}
                  className="v3-surface-tone flex items-start gap-3 rounded-[var(--v3-radius-card)] p-5 md:flex-col md:gap-2 md:p-7"
                >
                  {badge ? (
                    <>
                      <div className="min-w-[66px] shrink-0 rounded-xl bg-[var(--v3-bg)] px-2.5 py-2 text-center text-[20px] leading-none font-bold tracking-[-0.02em] tabular-nums text-[var(--v3-accent-figure)] md:hidden">
                        {badge}
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1 md:hidden">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--v3-text-muted)]">
                            {stat.category}
                          </span>
                          <span className="shrink-0 text-right text-[12px] not-italic text-[var(--v3-text-muted)]">
                            {stat.source}
                          </span>
                        </div>
                        <p className="text-[15px] leading-snug font-bold tracking-tight text-[var(--v3-text)]">
                          {rest}
                        </p>
                        <p className="text-[14px] leading-[1.5] text-[var(--v3-text-muted)]">
                          {stat.description}
                        </p>
                      </div>
                      <div className="hidden md:flex md:h-full md:flex-col md:gap-2">
                        <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--v3-text-muted)]">
                          {stat.category}
                        </span>
                        <p className="text-[24px] leading-[1.15] font-bold tracking-[-0.022em] tabular-nums text-[var(--v3-accent-figure)] md:text-[28px]">
                          {stat.metric}
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
                          {stat.description}
                        </p>
                        <p className="mt-auto pt-1 text-[12px] not-italic text-[var(--v3-text-muted)]">
                          {stat.source}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex h-full flex-col gap-2">
                      <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--v3-text-muted)]">
                        {stat.category}
                      </span>
                      <p className="text-[24px] leading-[1.15] font-bold tracking-[-0.022em] tabular-nums text-[var(--v3-accent-figure)] md:text-[28px]">
                        {stat.metric}
                      </p>
                      <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
                        {stat.description}
                      </p>
                      <p className="mt-auto pt-1 text-[12px] not-italic text-[var(--v3-text-muted)]">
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
            className="flex flex-col gap-6 md:gap-8"
          >
          <div className="w-full">
            <h2
              id="v3-scenarios-heading"
              className="w-full text-[26px] leading-[1.15] font-bold tracking-[-0.02em] md:text-[32px] md:tracking-[-0.024em]"
            >
              {data.scenarios.heading}
            </h2>
            {data.scenarios.subheading ? (
              <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.55] text-[var(--v3-text-muted)] md:text-[17px]">
                {data.scenarios.subheading}
              </p>
            ) : null}
          </div>

          <div className={`grid gap-3 md:gap-5 ${scenarioGridClass}`}>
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
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--v3-radius-inner)] bg-[var(--v3-pill-bg)]">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-4 text-[18px] leading-[1.3] font-semibold tracking-[-0.012em]">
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
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--v3-text)]">
                    <span>{card.actionLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </>
              );

              const cardClass =
                "v3-surface-tone v3-card-interactive v3-focus-ring group flex flex-col justify-between rounded-[var(--v3-radius-card)] p-4 md:p-5";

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
            className="flex flex-col gap-6 md:gap-8"
          >
            {data.answerCapsulesTitle ? (
              <h2
                id="v3-answer-capsules-heading"
                className="text-[26px] leading-[1.15] font-bold tracking-[-0.02em] md:text-[32px] md:tracking-[-0.024em]"
              >
                {data.answerCapsulesTitle}
              </h2>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {data.answerCapsules.map((item) => (
                <article
                  key={item.question}
                  className="v3-surface-tone flex flex-col gap-2 rounded-[var(--v3-radius-card)] p-5 md:p-6"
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
          className="grid scroll-mt-24 grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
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
        <footer className="grid grid-cols-1 gap-y-4 border-t border-[color-mix(in_srgb,var(--v3-text)_8%,transparent)] pt-10 pb-[max(48px,env(safe-area-inset-bottom))] text-[14px] leading-[1.45] text-[var(--v3-text-muted)] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-x-8 md:pt-12 md:pb-16">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={localizeInternalHref("/v3-preview", locale)}
              className="v3-focus-ring inline-flex min-h-11 items-center text-[15px] font-semibold tracking-[0.1em] text-[var(--v3-text)] transition-opacity duration-150 hover:opacity-70"
            >
              BREUS MEDIA
            </Link>
            <span aria-hidden="true" className="opacity-60">·</span>
            <span>{ui.footerLocation}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-0">
            <a
              href={V3_CONTACTS.phoneHref}
              className="v3-focus-ring inline-flex min-h-11 items-center text-[15px] font-semibold tabular-nums text-[var(--v3-text)] decoration-1 underline-offset-4 transition-colors duration-150 hover:underline"
            >
              {V3_CONTACTS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppHref(data.leadForm.defaultTask, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-focus-ring inline-flex min-h-11 items-center text-[14px] font-medium text-[var(--v3-text-muted)] decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[var(--v3-text)] hover:underline"
            >
              WhatsApp
            </a>
            <a
              href={V3_CONTACTS.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-focus-ring inline-flex min-h-11 items-center text-[14px] font-medium text-[var(--v3-text-muted)] decoration-1 underline-offset-4 transition-colors duration-150 hover:text-[var(--v3-text)] hover:underline"
            >
              Telegram
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
