import React from "react";
import Link from "next/link";
import { localizeInternalHref } from "@/data/v3/localeRoutes";
import { V3_CONTACTS, buildWhatsAppHref } from "@/data/v3/siteMapConfig";
import {
  HOME_ALL_ITEMS,
  HOME_UI_COPY,
  formatDirectionsCount,
  type HomeDirectionItem,
  type HomeLocale,
} from "@/data/v3/homeData";
import { V3HomeCover } from "./V3HomeCover";
import {
  V3HomeSheetProvider,
  V3HomeSheetTrigger,
} from "./V3HomeSheetController";
import { V3HomeStudioMaps } from "./V3HomeStudioMaps";

function CardInner({
  item,
  locale,
  priority = false,
}: {
  item: HomeDirectionItem;
  locale: HomeLocale;
  priority?: boolean;
}) {
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const countLabel = hasChildren
    ? formatDirectionsCount(item.children!.length, locale)
    : null;

  return (
    <>
      {/* Media layer */}
      <div className="relative h-full w-full overflow-hidden md:aspect-[16/10] md:h-auto md:shrink-0">
        <V3HomeCover
          cover={item.cover}
          alt={item.cover.alt[locale]}
          priority={priority}
        />

        {/* Mobile multi-layer dark gradient over photo */}
        <div
          aria-hidden="true"
          className="v3-home-mobile-gradient pointer-events-none absolute inset-0 z-[2] md:hidden"
        />

        {/* Top badges: ONLY geo (aerial360) and children count (ai_studio, aerial360) */}
        {item.geo || countLabel ? (
          <div className="pointer-events-none absolute inset-x-3 top-3 z-[3] flex items-center justify-between gap-2">
            {item.geo ? (
              <span className="v3-home-card-pill inline-flex h-7 items-center rounded-full px-2.5 text-[12px] font-semibold leading-none">
                {item.geo[locale]}
              </span>
            ) : (
              <span />
            )}

            {countLabel ? (
              <span className="v3-home-card-pill ml-auto inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-semibold leading-none">
                {item.status === "live" ? (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D9A55]"
                    aria-hidden="true"
                  />
                ) : null}
                <span>{countLabel}</span>
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Text content: overlaid on mobile (<=767px), white card body on md+ */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] p-4 md:pointer-events-auto md:static md:flex md:flex-1 md:flex-col md:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="v3-home-card-title text-[17px] leading-[1.22] font-extrabold tracking-[-0.015em] md:text-[18px] md:font-bold lg:text-[19px]">
            {item.title[locale]}
          </h3>
          <span
            aria-hidden="true"
            className="v3-home-card-arrow mt-0.5 shrink-0 text-[16px] leading-none font-medium transition-transform duration-200 group-hover:translate-x-0.5 md:text-[#6B6E75] md:group-hover:text-[#111214]"
          >
            →
          </span>
        </div>

        <p className="v3-home-card-desc mt-1.5 line-clamp-2 text-[13px] leading-[1.38] md:mt-2 md:text-[14.5px] md:leading-[1.5] md:text-[#45474D]">
          {item.desc[locale]}
        </p>
      </div>
    </>
  );
}

export function V3HomePage({ locale }: { locale: HomeLocale }) {
  const copy = HOME_UI_COPY;

  const cardShellClass =
    "v3-focus-ring group relative block aspect-[16/10] min-h-[222px] w-full overflow-hidden rounded-[16px] bg-[#111214] text-left md:flex md:aspect-auto md:min-h-0 md:flex-col md:rounded-[20px] md:border md:border-[#111214]/[0.06] md:bg-white md:shadow-[0_1px_2px_rgba(17,18,20,0.04)] md:transition-[transform,box-shadow] md:duration-300 md:ease-[cubic-bezier(0.22,1,0.36,1)] md:hover:-translate-y-1 md:hover:shadow-[0_24px_48px_-24px_rgba(17,18,20,0.22)]";

  return (
    <V3HomeSheetProvider locale={locale}>
      <main
        data-v3-skin="home"
        className="min-h-screen bg-[#F7F6F3] text-[#111214]"
      >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {/* 1. Compact Hero: only one H1, no subline, no buttons, no status legend */}
        <section className="pt-[calc(52px+24px)] pb-[18px] md:pt-[calc(68px+46px)] md:pb-[32px]">
          <h1 className="max-w-[22ch] text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-[#111214] sm:text-[36px] md:text-[42px] lg:text-[46px]">
            {copy.hero.h1[locale]}
          </h1>
        </section>

        {/* 2. Unified 9-card grid (3x3 desktop, compact photo-overlay feed on mobile) */}
        <section
          id="products"
          aria-label={copy.nav.products[locale]}
          className="scroll-mt-[68px] pb-14 md:scroll-mt-[84px] md:pb-20"
        >
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {HOME_ALL_ITEMS.map((item, index) => {
              const hasChildren = Boolean(
                item.children && item.children.length > 0
              );
              const priority = index < 3;

              if (hasChildren) {
                return (
                  <div
                    key={item.id}
                    className={`${cardShellClass} cursor-pointer`}
                  >
                    <CardInner
                      item={item}
                      locale={locale}
                      priority={priority}
                    />
                    <V3HomeSheetTrigger
                      itemId={item.id}
                      label={item.title[locale]}
                    />
                  </div>
                );
              }

              if (item.status === "live" && item.href) {
                return (
                  <Link
                    key={item.id}
                    href={localizeInternalHref(item.href, locale)}
                    className={cardShellClass}
                  >
                    <CardInner
                      item={item}
                      locale={locale}
                      priority={priority}
                    />
                  </Link>
                );
              }

              return (
                <a
                  key={item.id}
                  href={buildWhatsAppHref(item.whatsappTask[locale], locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardShellClass}
                >
                  <CardInner
                    item={item}
                    locale={locale}
                    priority={priority}
                  />
                </a>
              );
            })}
          </div>
        </section>

        {/* 3. Compact About Studio block with 2 minimalist SVG maps */}
        <section
          id="studio"
          aria-labelledby="v3-studio-heading"
          className="scroll-mt-[68px] border-t border-[#111214]/10 py-12 md:scroll-mt-[84px] md:py-16"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#5C5F66] uppercase">
                {copy.studio.label[locale]}
              </p>
              <h2
                id="v3-studio-heading"
                className="mt-3 max-w-[20ch] text-[24px] leading-[1.16] font-bold tracking-[-0.025em] text-[#111214] md:text-[32px]"
              >
                {copy.studio.title[locale]}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.6] text-[#45474D] md:text-[16.5px]">
                {copy.studio.body[locale]}
              </p>
            </div>

            <div className="lg:col-span-6">
              <V3HomeStudioMaps locale={locale} />
            </div>
          </div>
        </section>

        {/* 4. Dark Final Contact block (#111214) */}
        <section
          id="contact"
          aria-labelledby="v3-contact-heading"
          className="scroll-mt-[68px] pb-10 md:scroll-mt-[84px] md:pb-14"
        >
          <div className="rounded-[24px] bg-[#111214] px-5 py-8 text-[#F7F6F3] sm:px-8 sm:py-10 md:rounded-[28px] md:px-12 md:py-12">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-white/60 uppercase">
              {copy.contact.label[locale]}
            </p>
            <h2
              id="v3-contact-heading"
              className="v3-home-contact-heading mt-3 max-w-[24ch] text-[22px] leading-[1.18] font-bold tracking-[-0.024em] sm:text-[28px] md:text-[34px]"
            >
              {copy.contact.title[locale]}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.55] text-white/75 md:text-[16px]">
              {copy.contact.subtitle[locale]}
            </p>

            {/* 4 buttons: 2x2 on mobile 390px (h-[48px], gap-[10px]), 4 equal columns on md+ */}
            <div className="mt-7 grid grid-cols-2 gap-[10px] md:grid-cols-4 md:gap-3">
              <a
                href={V3_CONTACTS.emailHref}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white/18 md:h-[52px] md:text-[15px]"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <rect
                    x="2.5"
                    y="4.5"
                    width="15"
                    height="11"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M3.5 5.5 10 10.5l6.5-5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{copy.contact.email[locale]}</span>
              </a>

              <a
                href={buildWhatsAppHref(copy.contact.waDefaultTask[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#C24E2A] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#A9411F] md:h-[52px] md:text-[15px]"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 16.5l1.1-3.4A6.8 6.8 0 1 1 7.2 15.6l-3.7.9z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{copy.contact.whatsapp[locale]}</span>
              </a>

              <a
                href={V3_CONTACTS.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white/18 md:h-[52px] md:text-[15px]"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M17.5 3.5 2.5 9.3l5.3 1.8 2 5.4 2.8-3.2 3.7 2.7 1.2-12.5z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{copy.contact.telegram[locale]}</span>
              </a>

              <a
                href={V3_CONTACTS.phoneHref}
                className="v3-focus-ring inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white/18 md:h-[52px] md:text-[15px]"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M4.2 3.5h2.6l1.3 3.4-1.6 1.3a10.5 10.5 0 0 0 5.3 5.3l1.3-1.6 3.4 1.3v2.6a1.5 1.5 0 0 1-1.6 1.5A12.4 12.4 0 0 1 2.7 5.1 1.5 1.5 0 0 1 4.2 3.5z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{copy.contact.call[locale]}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Quiet minimal footer */}
        <footer className="pb-8 text-[13px] text-[#5C5F66]">
          © 2026 {copy.brand} · {copy.footer.location[locale]}
        </footer>
      </div>
      </main>
    </V3HomeSheetProvider>
  );
}
