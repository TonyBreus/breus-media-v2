import type { Metadata } from "next";
import { aerialHotelsData } from "@/data/v3/services/aerialHotelsData";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialHotelsData.meta.title,
  description: aerialHotelsData.meta.description,
  alternates: {
    canonical: "/v3/aerial/hotels",
    languages: {
      ru: "/v3/aerial/hotels",
      en: "/v3/en/aerial/hotels",
      "x-default": "/v3/aerial/hotels",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: aerialHotelsData.meta.title,
    description: aerialHotelsData.meta.description,
    url: "/v3/aerial/hotels",
    images: [
      {
        url: "/media/drone-service/webp/hotels-resorts-5.webp",
        width: 1600,
        height: 893,
        alt: aerialHotelsData.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialHotelsData.meta.title,
    description: aerialHotelsData.meta.description,
    images: ["/media/drone-service/webp/hotels-resorts-5.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialHotelsPage() {
  return (
    <>
      <ServiceJsonLd data={aerialHotelsData} locale="ru" />
      <div data-v3-skin="aerial">
        <ServicePageTemplate data={aerialHotelsData} locale="ru" />
      </div>
    </>
  );
}
