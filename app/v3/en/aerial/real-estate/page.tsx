import type { Metadata } from "next";
import { aerialRealEstateDataEn } from "@/data/v3/services/aerialRealEstateDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialRealEstateDataEn.meta.title,
  description: aerialRealEstateDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/aerial/real-estate",
    languages: {
      ru: "/v3/aerial/real-estate",
      en: "/v3/en/aerial/real-estate",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: aerialRealEstateDataEn.meta.title,
    description: aerialRealEstateDataEn.meta.description,
    url: "/v3/en/aerial/real-estate",
    images: [
      {
        url: "/media/drone-service/webp/drone-facade-2.webp",
        width: 1600,
        height: 893,
        alt: aerialRealEstateDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialRealEstateDataEn.meta.title,
    description: aerialRealEstateDataEn.meta.description,
    images: ["/media/drone-service/webp/drone-facade-2.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialRealEstateEnPage() {
  return (
    <>
      <ServiceJsonLd data={aerialRealEstateDataEn} locale="en" />
      <ServicePageTemplate data={aerialRealEstateDataEn} locale="en" />
    </>
  );
}
