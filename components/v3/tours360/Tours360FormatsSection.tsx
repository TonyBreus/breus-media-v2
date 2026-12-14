import React from "react";

export interface Tours360FormatCard {
  id: string;
  eyebrow: string;
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
}

export interface Tours360FormatsData {
  heading: string;
  subheading: string;
  items: Tours360FormatCard[];
  footnote: string;
}

export function Tours360FormatsSection({
  data,
}: {
  data: Tours360FormatsData;
}) {
  return (
    <section
      data-testid="tours360-formats-section"
      aria-labelledby="v3-tours360-formats-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6">
        <h2
          id="v3-tours360-formats-heading"
          className="shrink-0 text-2xl leading-tight font-bold tracking-tight md:text-[28px]"
        >
          {data.heading}
        </h2>
        {data.subheading ? (
          <p className="text-sm leading-snug text-[var(--v3-text-muted)] md:text-[15px]">
            {data.subheading}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {data.items.map((item) => (
          <article
            key={item.id}
            data-testid="tours360-format-card"
            className="v3-glass-surface v3-card-interactive flex flex-col gap-3.5 rounded-[22px] border border-[#111214]/10 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider uppercase text-[var(--v3-accent-gold-text)]">
                {item.eyebrow}
              </span>
              <span className="inline-flex items-center rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-3 py-1 text-xs font-semibold text-[var(--v3-text)]">
                {item.badge}
              </span>
            </div>

            <h3 className="text-lg font-bold tracking-tight text-[var(--v3-text)] md:text-xl">
              {item.title}
            </h3>

            <p className="text-[15px] leading-relaxed text-[var(--v3-text-muted)]">
              {item.summary}
            </p>

            {item.bullets.length > 0 ? (
              <ul className="space-y-1.5 border-t border-[var(--v3-surface-border)] pt-3 text-sm leading-relaxed text-[var(--v3-text-muted)]">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>• {bullet}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>

      {data.footnote ? (
        <p className="text-sm leading-relaxed text-[var(--v3-text-muted)]">
          {data.footnote}
        </p>
      ) : null}
    </section>
  );
}
