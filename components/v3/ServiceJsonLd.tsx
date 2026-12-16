import React from "react";
import type { ServicePageData } from "@/data/v3/services/types";
import { localizeInternalHref } from "@/data/v3/localeRoutes";

function extractFirstNumericPrice(priceText: string): string | undefined {
  const firstSegment = priceText.split(/[–—-]/)[0] ?? priceText;
  const cleaned = firstSegment.replace(/(\d)[\s\u00A0,](?=\d{3}(?:\D|$))/g, "$1");
  const match = cleaned.match(/\d+(?:\.\d+)?/);
  return match ? match[0] : undefined;
}

function detectPriceCurrency(
  priceText: string | undefined,
  schemaCurrency?: string
): string {
  if (schemaCurrency) return schemaCurrency;
  if (priceText && /(\$|\bUSD\b)/i.test(priceText)) return "USD";
  return "GEL";
}

export function ServiceJsonLd({
  data,
  locale = "ru",
}: {
  data: ServicePageData;
  locale?: "ru" | "en";
}) {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
  ).replace(/\/$/, "");
  const pageUrl = `${baseUrl}${localizeInternalHref(data.canonicalPath, locale)}`;
  const inLanguage = locale === "en" ? "en" : "ru";

  const normalizedLowPrice = extractFirstNumericPrice(data.schema.lowPrice);
  const normalizedHighPrice = data.schema.highPrice
    ? extractFirstNumericPrice(data.schema.highPrice)
    : undefined;

  const aggregateCurrency =
    data.schema.priceCurrency ??
    (data.tariffs.plans.some((p) => /(\$|\bUSD\b)/i.test(p.price)) ||
    /(\$|\bUSD\b)/i.test(data.schema.lowPrice)
      ? "USD"
      : "GEL");

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.schema.serviceName,
    serviceType: data.schema.serviceType,
    description: data.schema.description,
    inLanguage,
    url: pageUrl,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: data.schema.areaServed,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: aggregateCurrency,
      ...(normalizedLowPrice !== undefined ? { lowPrice: normalizedLowPrice } : {}),
      ...(normalizedHighPrice !== undefined ? { highPrice: normalizedHighPrice } : {}),
      ...(data.schema.offerCount ? { offerCount: data.schema.offerCount } : {}),
      ...(data.tariffs.plans.length > 0
        ? {
            offers: data.tariffs.plans.map((plan) => {
              const parsedPrice = extractFirstNumericPrice(plan.price);
              return {
                "@type": "Offer",
                name: plan.title,
                ...(parsedPrice !== undefined ? { price: parsedPrice } : {}),
                priceCurrency: detectPriceCurrency(
                  plan.price,
                  data.schema.priceCurrency
                ),
                description: plan.description,
              };
            }),
          }
        : {}),
    },
    ...(data.schema.offerCatalog
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: data.schema.offerCatalog.name,
            itemListElement: data.schema.offerCatalog.items.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.name,
                description: item.description,
              },
            })),
          },
        }
      : {}),
  };

  const sourceFaq =
    data.underwater?.faq && data.underwater.faq.length > 0
      ? data.underwater.faq
      : (data.answerCapsules ?? []);
  const seenQuestions = new Set<string>();
  const mergedFaq = sourceFaq.filter((item) => {
    const normalized = item.question.trim().toLowerCase().replace(/\s+/g, " ");
    if (!normalized || seenQuestions.has(normalized)) return false;
    seenQuestions.add(normalized);
    return true;
  });

  const faqSchema =
    mergedFaq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage,
          mainEntity: mergedFaq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: data.breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href
        ? `${baseUrl}${localizeInternalHref(crumb.href, locale)}`
        : pageUrl,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
