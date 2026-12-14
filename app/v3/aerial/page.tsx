import type { Metadata } from "next";
import { aerialData } from "@/data/v3/services/aerialData";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialData.meta.title,
  description: aerialData.meta.description,
  alternates: {
    canonical: "/v3/aerial",
    languages: {
      ru: "/v3/aerial",
      en: "/v3/en/aerial",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: aerialData.meta.title,
    description: aerialData.meta.description,
    url: "/v3/aerial",
    images: [
      {
        url: "/media/drone-service/webp/hotels-resorts-5.webp",
        width: 1600,
        height: 893,
        alt: aerialData.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialData.meta.title,
    description: aerialData.meta.description,
    images: ["/media/drone-service/webp/hotels-resorts-5.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialPage() {
  return (
    <>
      <ServiceJsonLd data={aerialData} locale="ru" />
      <ServicePageTemplate data={aerialData} locale="ru" />
    </>
  );
}
