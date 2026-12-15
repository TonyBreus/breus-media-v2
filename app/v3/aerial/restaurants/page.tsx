import type { Metadata } from "next";
import { aerialRestaurantsData } from "@/data/v3/services/aerialRestaurantsData";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialRestaurantsData.meta.title,
  description: aerialRestaurantsData.meta.description,
  alternates: {
    canonical: "/v3/aerial/restaurants",
    languages: {
      ru: "/v3/aerial/restaurants",
      en: "/v3/en/aerial/restaurants",
      "x-default": "/v3/aerial/restaurants",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: aerialRestaurantsData.meta.title,
    description: aerialRestaurantsData.meta.description,
    url: "/v3/aerial/restaurants",
    images: [
      {
        url: "/media/drone-service/webp/restaurants-3.webp",
        width: 1600,
        height: 893,
        alt: aerialRestaurantsData.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialRestaurantsData.meta.title,
    description: aerialRestaurantsData.meta.description,
    images: ["/media/drone-service/webp/restaurants-3.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialRestaurantsPage() {
  return (
    <>
      <ServiceJsonLd data={aerialRestaurantsData} />
      <ServicePageTemplate data={aerialRestaurantsData} />
    </>
  );
}
