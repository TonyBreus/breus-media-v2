import React from "react";
import { V3_CONTACTS } from "@/data/v3/siteMapConfig";
import type { ServicePageData } from "@/data/v3/services/types";

export function ServiceJsonLd({ data }: { data: ServicePageData }) {
  const baseUrl = "https://breus.media";
  const pageUrl = `${baseUrl}${data.canonicalPath}`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#organization`,
    name: "Breus Media",
    url: baseUrl,
    telephone: V3_CONTACTS.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Тбилиси",
      addressCountry: "GE",
    },
    areaServed: data.schema.areaServed,
    currenciesAccepted: "GEL",
    sameAs: [V3_CONTACTS.telegramHref],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.schema.serviceName,
    serviceType: data.schema.serviceType,
    description: data.schema.description,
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
      offers: data.tariffs.plans.map((plan) => ({
        "@type": "Offer",
        name: plan.title,
        price: plan.price.replace(/[^\d]/g, ""),
        priceCurrency: "GEL",
        description: plan.description,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.underwater.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
