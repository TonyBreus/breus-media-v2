import type { Metadata } from "next";
import { aerialDataEn } from "@/data/v3/services/aerialDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialDataEn.meta.title,
  description: aerialDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/aerial",
    languages: {
      ru: "/v3/aerial",
      en: "/v3/en/aerial",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: aerialDataEn.meta.title,
    description: aerialDataEn.meta.description,
    url: "/v3/en/aerial",
    images: [
      {
        url: "/media/drone-service/webp/hotels-resorts-5.webp",
        width: 1600,
        height: 893,
        alt: aerialDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialDataEn.meta.title,
    description: aerialDataEn.meta.description,
    images: ["/media/drone-service/webp/hotels-resorts-5.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialEnPage() {
  return (
    <>
      <ServiceJsonLd data={aerialDataEn} locale="en" />
      <ServicePageTemplate data={aerialDataEn} locale="en" />
    </>
  );
}
