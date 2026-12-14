import React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MessageCircle } from "lucide-react";
import {
  V3_CONTACTS,
  buildWhatsAppHref,
  resolveServiceLink,
} from "@/data/v3/siteMapConfig";
import type { ServicePageData } from "@/data/v3/services/types";
import { AerialHeroCarousel } from "./AerialHeroCarousel";
import { AerialRoiCalculator } from "./AerialRoiCalculator";
import {
  ServiceDetailsTabs,
  type ServiceDetailsTabItem,
} from "./ServiceDetailsTabs";
import { ServiceLeadForm } from "./ServiceLeadForm";

export function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const scenarioGridClass =
    data.scenarios.columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 md:grid-cols-3";

  const referencesTabLabel =
    data.id === "aerial-real-estate"
      ? "Регламент и районы"
      : "Регламент и форматы";

  const detailTabs: ServiceDetailsTabItem[] = [
    ...(data.interactiveSlot?.kind === "roi-calculator"
      ? [
          {
            id: "roi",
            label: "Калькулятор ROI",
            content: (
              <AerialRoiCalculator
                heading={data.interactiveSlot.heading}
                subheading={data.interactiveSlot.subheading}
              />
            ),
          },
        ]
      : []),
    {
      id: "process",
      label: "Этапы работы",
      content: (
        <section
          aria-labelledby="v3-process-heading"
          className="flex flex-col gap-4"
        >
          <h2
            id="v3-process-heading"
            className="text-xl font-bold tracking-tight md:text-2xl"
          >
            {data.process.heading}
          </h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {data.process.steps.map((step) => (
              <div
                key={step.num}
                className="v3-glass-surface v3-card-interactive flex flex-col gap-2 rounded-[22px] p-5"
              >
                <span className="text-sm font-bold tabular-nums text-[var(--v3-accent-gold-text)]">
                  {step.num}
                </span>
                <h3 className="text-base font-bold tracking-tight md:text-lg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--v3-text-muted)] md:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ),
    },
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
                              item.whatsappTask ?? item.label
                            )
                          : {
                              href: buildWhatsAppHref(
                                item.whatsappTask ?? item.label
                              ),
                              isReady: false,
                              isExternal: true,
                            };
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
                              <Link href={resolved.href} className={cls}>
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
      data-v3-skin={data.id === "aerial" ? "aerial" : undefined}
      className="pt-[52px] pb-20 text-base leading-relaxed md:pt-[68px] md:pb-20 md:text-[17px]"
    >
      {/* 1. Compact Intro Hero */}
      <section className="mx-auto max-w-[1280px] px-4 pt-5 pb-8 md:px-8 md:pt-10 md:pb-10">
        <nav
          aria-label="Хлебные крошки"
          className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--v3-text-muted)]"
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

        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            <h1 className="text-[32px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[42px] lg:text-[48px]">
              {data.hero.title}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[18px]">
              {data.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {data.hero.primaryCtaLabel ? (
                <a
                  href={buildWhatsAppHref(data.hero.primaryWhatsappTask)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-btn-tactile v3-focus-ring inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] hover:opacity-90 md:text-base"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{data.hero.primaryCtaLabel}</span>
                </a>
              ) : null}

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
            </div>
          </div>

          <div className="lg:col-span-6">
            {data.heroSlides && data.heroSlides.length > 0 ? (
              <AerialHeroCarousel slides={data.heroSlides} />
            ) : (
              <div className="aspect-[4/3] overflow-hidden rounded-[24px] border border-[var(--v3-surface-border)] shadow-[var(--v3-glass-shadow)]">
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
          aria-label="Ключевые параметры"
          style={{
            backgroundColor: "var(--v3-strip-bg)",
            color: "var(--v3-strip-text)",
          }}
          className="w-full py-3.5"
        >
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-1.5 px-4 md:px-8">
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

      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-4 pt-8 md:gap-10 md:px-8 md:pt-10">
        {/* 3. Priority Tariffs & Add-ons — IMMEDIATELY after Hero + Fact Strip */}
        <section
          id="tariffs"
          aria-labelledby="v3-tariffs-heading"
          className="flex scroll-mt-20 flex-col gap-4"
        >
          <div className="max-w-3xl">
            <h2
              id="v3-tariffs-heading"
              className="text-2xl font-bold tracking-tight md:text-[32px]"
            >
              {data.tariffs.heading}
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[17px]">
              {data.tariffs.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {data.tariffs.plans.map((plan) => (
              <article
                key={plan.id}
                className={`v3-card-interactive flex h-full flex-col justify-between gap-4 rounded-[24px] p-5 md:p-6 ${
                  plan.featured ? "v3-featured-card" : "v3-glass-surface"
                }`}
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold tracking-tight md:text-xl">
                    {plan.title}
                  </h3>
                  <p className="text-[28px] leading-none font-bold tracking-tight tabular-nums md:text-[34px]">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-[var(--v3-text-muted)]">
                    {plan.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppHref(plan.whatsappTask)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`aerial-tariff-cta-${plan.id}`}
                  className={`v3-btn-tactile v3-focus-ring mt-auto inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold hover:opacity-90 md:text-base ${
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

          <p className="text-center text-sm font-medium text-[var(--v3-text-muted)] tabular-nums md:text-base">
            {data.tariffs.addonsLine}
          </p>
        </section>

        {/* 4. Compact Scenarios */}
        <section
          aria-labelledby="v3-scenarios-heading"
          className="flex flex-col gap-4"
        >
          <div className="max-w-3xl">
            <h2
              id="v3-scenarios-heading"
              className="text-2xl font-bold tracking-tight md:text-[32px]"
            >
              {data.scenarios.heading}
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-[var(--v3-text-muted)] md:text-[17px]">
              {data.scenarios.subheading}
            </p>
          </div>

          <div className={`grid gap-4 ${scenarioGridClass}`}>
            {data.scenarios.items.map((card) => {
              const resolved = card.serviceId
                ? resolveServiceLink(card.serviceId, card.whatsappTask)
                : {
                    href: buildWhatsAppHref(card.whatsappTask),
                    isReady: false,
                    isExternal: true,
                  };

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
                <Link key={card.id} href={resolved.href} className={cardClass}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </section>

        {/* 5. Compact Tabbed Workspace (100% SSR HTML) */}
        <section aria-label="Подробности и ответы на вопросы">
          <ServiceDetailsTabs tabs={detailTabs} />
        </section>

        {/* 6. Bottom Lead Form + 2 Related Service Cards */}
        <section
          aria-label="Заявка и смежные услуги"
          className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <ServiceLeadForm
              heading={data.leadForm.heading}
              subheading={data.leadForm.subheading}
              defaultTask={data.leadForm.defaultTask}
              taskPlaceholder={data.leadForm.taskPlaceholder}
            />
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-5">
            <h2 className="px-1 text-lg font-bold tracking-tight">
              {data.related.heading}
            </h2>
            {data.related.items.map((rel) => {
              const resolved = rel.serviceId
                ? resolveServiceLink(rel.serviceId, rel.whatsappTask)
                : {
                    href: buildWhatsAppHref(rel.whatsappTask),
                    isReady: false,
                    isExternal: true,
                  };
              const cls =
                "v3-glass-surface v3-card-interactive v3-focus-ring group flex items-center gap-4 rounded-[22px] p-3.5";
              const inner = (
                <>
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-[var(--v3-pill-bg)] sm:h-24 sm:w-28">
                    <img
                      src={rel.image}
                      alt={rel.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold tracking-tight">
                        {rel.title}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--v3-accent-gold-text)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                      {rel.description}
                    </p>
                  </div>
                </>
              );

              return resolved.isExternal ? (
                <a
                  key={rel.id}
                  href={resolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <Link key={rel.id} href={resolved.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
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
            <span>Тбилиси, Грузия</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-medium">
            <a
              href={V3_CONTACTS.phoneHref}
              className="v3-focus-ring tabular-nums transition-colors hover:text-[var(--v3-text)]"
            >
              {V3_CONTACTS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppHref(data.leadForm.defaultTask)}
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
