import React from "react";
import { V3_CONTACTS } from "@/data/v3/siteMapConfig";
import type { ServicePageData } from "@/data/v3/services/types";

function extractFirstNumericPrice(priceText: string): string | undefined {
  const firstSegment = priceText.split(/[–—-]/)[0] ?? priceText;
  const match = firstSegment.match(/\d+(?:[.,]\d+)?/);
  return match ? match[0].replace(",", ".") : undefined;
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
  const pageUrl = `${baseUrl}${data.canonicalPath}`;
  const inLanguage = locale === "en" ? "en" : "ru";

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${baseUrl}/#organization`,
    name: "Breus Media",
    url: baseUrl,
    email: "hello@breus.media",
    telephone: V3_CONTACTS.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "en" ? "Tbilisi" : "Тбилиси",
      addressCountry: "GE",
    },
    areaServed: data.schema.areaServed,
    currenciesAccepted: "GEL",
    sameAs: [
      "https://www.instagram.com/breusmedia",
      "https://www.facebook.com/breusmedia",
      V3_CONTACTS.telegramHref,
    ],
  };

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
      priceCurrency: "GEL",
      lowPrice: data.schema.lowPrice,
      highPrice: data.schema.highPrice,
      offerCount: data.schema.offerCount,
      offers: data.tariffs.plans.map((plan) => {
        const parsedPrice = extractFirstNumericPrice(plan.price);
        return {
          "@type": "Offer",
          name: plan.title,
          ...(parsedPrice !== undefined ? { price: parsedPrice } : {}),
          priceCurrency: "GEL",
          description: plan.description,
        };
      }),
    },
  };

  const seenQuestions = new Set<string>();
  const mergedFaq = [
    ...(data.answerCapsules ?? []),
    ...(data.underwater?.faq ?? []),
  ].filter((item) => {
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
      item: crumb.href ? `${baseUrl}${crumb.href}` : pageUrl,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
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
