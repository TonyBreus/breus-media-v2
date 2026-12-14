import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, Globe, MapPin } from "lucide-react";
import {
  V3_CONTACTS,
  buildWhatsAppHref,
  resolveServiceLink,
} from "@/data/v3/siteMapConfig";
import type { Tours360PageData } from "@/data/v3/services/tours360Data";
import { ServiceLeadForm } from "@/components/v3/ServiceLeadForm";
import { PanoramaStage360 } from "./PanoramaStage360";

export function Tours360View({ data }: { data: Tours360PageData }) {
  return (
    <main
      data-v3-skin="optics-360"
      className="relative pt-[52px] pb-20 md:pt-[68px] md:pb-24"
    >
      {/* 1. Balanced Centered Hero + Clean Interactive 360° Panorama Stage */}
      <section className="mx-auto max-w-[1280px] px-4 pt-5 pb-8 md:px-8 md:pt-8 md:pb-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <nav
            aria-label="Хлебные крошки"
            className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[var(--v3-text-muted)]"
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

          <h1 className="text-[28px] leading-[1.12] font-bold tracking-[-0.028em] [text-wrap:balance] sm:text-[38px] lg:text-[44px]">
            {data.hero.title}
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--v3-text-muted)] sm:text-[16px]">
            {data.hero.subtitle}
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href="#tariffs"
              data-testid="hero-tariffs-anchor"
              className="v3-btn-tactile v3-focus-ring inline-flex min-h-[46px] items-center rounded-full bg-[var(--v3-btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] shadow-sm hover:opacity-92"
            >
              {data.hero.anchorCtaLabel}
            </a>
          </div>
        </div>

        <div className="mt-6 md:mt-8">
          <PanoramaStage360
            image={data.panorama.image}
            imageAlt={data.panorama.imageAlt}
          />
        </div>
      </section>

      {/* 2. Optical Horizontal Line of 4 Honest Facts */}
      <section
        aria-label="Ключевые параметры 360°-съёмки"
        className="border-y border-[var(--v3-surface-border)] bg-[var(--v3-strip-bg)] py-3.5"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 md:px-8">
          {data.facts.map((fact, idx) => (
            <React.Fragment key={fact.label}>
              {idx > 0 ? (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-[var(--v3-accent-gold)] opacity-55 md:inline-block"
                />
              ) : null}
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--v3-strip-text)] sm:text-sm">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--v3-accent-sky)] md:hidden"
                />
                <span>{fact.label}</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 pt-10 md:gap-16 md:px-8 md:pt-12">
        {/* 3. Two Publishing Formats: Google Maps vs Website Tour */}
        <section aria-labelledby="v3-360-formats-heading" className="flex flex-col gap-5">
          <div className="max-w-3xl">
            <h2
              id="v3-360-formats-heading"
              className="text-2xl font-bold tracking-tight md:text-[30px]"
            >
              {data.formats.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)] sm:text-base">
              {data.formats.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {data.formats.items.map((format) => {
              const isMaps = format.id === "google-maps";
              return (
                <article
                  key={format.id}
                  className="v3-glass-surface v3-card-interactive flex flex-col justify-between gap-4 rounded-[26px] p-6 md:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[var(--v3-accent-gold-text)] uppercase">
                        {isMaps ? (
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{format.eyebrow}</span>
                      </span>

                      <span className="rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--v3-text)]">
                        {format.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                      {format.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                      {format.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[var(--v3-surface-border)] pt-4 text-sm leading-relaxed text-[var(--v3-text)]">
                    {format.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--v3-accent-sky)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <p className="text-xs font-medium text-[var(--v3-text-muted)] sm:text-sm">
            {data.formats.footnote}
          </p>
        </section>

        {/* 4. 5 Spaces We Capture (Smart Switcher via siteMapConfig.ts) */}
        <section aria-labelledby="v3-360-spaces-heading" className="flex flex-col gap-5">
          <div className="max-w-3xl">
            <h2
              id="v3-360-spaces-heading"
              className="text-2xl font-bold tracking-tight md:text-[30px]"
            >
              {data.scenarios.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)] sm:text-base">
              {data.scenarios.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.scenarios.items.map((card, idx) => {
              const resolved = card.serviceId
                ? resolveServiceLink(card.serviceId, card.whatsappTask)
                : {
                    href: buildWhatsAppHref(card.whatsappTask),
                    isReady: false,
                    isExternal: true,
                  };

              const cardClass = `v3-glass-surface v3-card-interactive v3-focus-ring group flex flex-col justify-between rounded-[24px] p-4 ${
                idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""
              }`;

              const inner = (
                <>
                  <div>
                    <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-[var(--v3-pill-bg)]">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3.5 text-lg font-bold tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--v3-text-muted)] sm:text-sm">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--v3-accent-gold-text)]">
                    <span>{card.actionLabel}</span>
                  </span>
                </>
              );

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

        {/* 5. 3 Fully Clickable Tariff Cards in GEL with mt-auto Aligned Visual Buttons */}
        <section
          id="tariffs"
          aria-labelledby="v3-360-tariffs-heading"
          className="flex scroll-mt-24 flex-col gap-5"
        >
          <div className="max-w-3xl">
            <h2
              id="v3-360-tariffs-heading"
              className="text-2xl font-bold tracking-tight md:text-[30px]"
            >
              {data.tariffs.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)] sm:text-base">
              {data.tariffs.subheading}
            </p>
          </div>

          <div
            data-testid="tariffs-grid"
            className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3"
          >
            {data.tariffs.plans.map((plan) => (
              <a
                key={plan.id}
                href={buildWhatsAppHref(plan.whatsappTask)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`tariff-card-${plan.id}`}
                className={`v3-focus-ring group flex h-full cursor-pointer flex-col rounded-[26px] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--v3-surface-border-strong)] md:p-7 ${
                  plan.featured ? "v3-featured-card" : "v3-glass-surface"
                }`}
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[var(--v3-accent-gold-text)] uppercase tabular-nums">
                    {plan.scopeTag}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight">
                    {plan.title}
                  </h3>
                  <p className="text-[30px] leading-none font-bold tracking-tight tabular-nums md:text-[34px]">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-5 mb-6 space-y-2.5 border-t border-[var(--v3-surface-border)] pt-4 text-xs leading-relaxed text-[var(--v3-text)] sm:text-sm">
                  {plan.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v3-accent-sky)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mb-5 text-xs leading-relaxed text-[var(--v3-text-muted)]">
                  {plan.note}
                </p>

                <span
                  data-testid={`tariff-cta-${plan.id}`}
                  className={`mt-auto inline-flex min-h-[46px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    plan.featured
                      ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] group-hover:opacity-92"
                      : "border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] text-[var(--v3-text)] group-hover:bg-[var(--v3-btn-primary-bg)] group-hover:text-[var(--v3-btn-primary-text)]"
                  }`}
                >
                  {plan.ctaLabel}
                </span>
              </a>
            ))}
          </div>

          <p className="text-center text-xs leading-relaxed text-[var(--v3-text-muted)] tabular-nums sm:text-sm">
            {data.tariffs.addonsLine}
          </p>
        </section>

        {/* 6. 4 Work Steps + Deep Underwater SSR Details & Local FAQ */}
        <section
          aria-labelledby="v3-360-process-heading"
          className="flex flex-col gap-6"
        >
          <h2
            id="v3-360-process-heading"
            className="text-2xl font-bold tracking-tight md:text-[30px]"
          >
            {data.process.heading}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.process.steps.map((step) => (
              <div
                key={step.num}
                className="v3-glass-surface v3-card-interactive flex flex-col gap-2 rounded-[22px] p-5"
              >
                <span className="text-xs font-bold tracking-[0.08em] text-[var(--v3-accent-gold-text)] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--v3-text-muted)] sm:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Native <details> Reference Layer — 100% present in initial SSR HTML */}
          <div className="pt-2">
            <div className="max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">
                {data.underwater.heading}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                {data.underwater.subheading}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {data.underwater.references.map((ref) => (
                <details
                  key={ref.id}
                  className="v3-glass-surface group rounded-[20px] px-5 py-4"
                >
                  <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[var(--v3-text)] sm:text-base">
                    <span>{ref.title}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-3 space-y-2.5 border-t border-[var(--v3-surface-border)] pt-3 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                    <p>{ref.summary}</p>
                    {ref.bullets ? (
                      <ul className="space-y-1.5">
                        {ref.bullets.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Local FAQ on Native <details> — 100% present in initial SSR HTML */}
          <div className="pt-2">
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">
              {data.underwater.faqHeading}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {data.underwater.faq.map((item) => (
                <details
                  key={item.question}
                  className="v3-glass-surface group rounded-[20px] px-5 py-4"
                >
                  <summary className="v3-focus-ring flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[var(--v3-text)] sm:text-base">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[var(--v3-text-muted)] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 border-t border-[var(--v3-surface-border)] pt-3 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Showcase Sample Bridge + Single-Action Lead Form + Related Services + Footer */}
        <section
          aria-label="Образец стиля сайта, заявка и смежные услуги"
          className="flex flex-col gap-6"
        >
          <aside className="v3-glass-surface flex flex-col justify-between gap-4 rounded-[26px] border border-[var(--v3-surface-border-strong)] p-6 md:flex-row md:items-center md:p-7">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.12em] text-[var(--v3-accent-gold-text)] uppercase">
                {data.showcaseBridge.eyebrow}
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight md:text-2xl">
                {data.showcaseBridge.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                {data.showcaseBridge.text}
              </p>
            </div>

            <a
              href={buildWhatsAppHref(data.showcaseBridge.whatsappTask)}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn-tactile v3-focus-ring inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-[var(--v3-surface-border-strong)] bg-[var(--v3-pill-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
            >
              {data.showcaseBridge.ctaLabel}
            </a>
          </aside>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ServiceLeadForm
                heading={data.leadForm.heading}
                subheading={data.leadForm.subheading}
                defaultTask={data.leadForm.defaultTask}
                taskPlaceholder={data.leadForm.taskPlaceholder}
                formatOptions={data.leadForm.formatOptions}
                singleAction={data.leadForm.singleAction}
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
                      <p className="mt-1 text-xs leading-relaxed text-[var(--v3-text-muted)]">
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
          </div>
        </section>

        {/* Concise Footer */}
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
