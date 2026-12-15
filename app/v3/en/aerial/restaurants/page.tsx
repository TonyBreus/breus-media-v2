import type { Metadata } from "next";
import { aerialRestaurantsDataEn } from "@/data/v3/services/aerialRestaurantsDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialRestaurantsDataEn.meta.title,
  description: aerialRestaurantsDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/aerial/restaurants",
    languages: {
      ru: "/v3/aerial/restaurants",
      en: "/v3/en/aerial/restaurants",
      "x-default": "/v3/aerial/restaurants",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: aerialRestaurantsDataEn.meta.title,
    description: aerialRestaurantsDataEn.meta.description,
    url: "/v3/en/aerial/restaurants",
    images: [
      {
        url: "/media/drone-service/webp/restaurants-3.webp",
        width: 1600,
        height: 893,
        alt: aerialRestaurantsDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialRestaurantsDataEn.meta.title,
    description: aerialRestaurantsDataEn.meta.description,
    images: ["/media/drone-service/webp/restaurants-3.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialRestaurantsEnPage() {
  return (
    <>
      <ServiceJsonLd data={aerialRestaurantsDataEn} locale="en" />
      <ServicePageTemplate data={aerialRestaurantsDataEn} locale="en" />
    </>
  );
}
