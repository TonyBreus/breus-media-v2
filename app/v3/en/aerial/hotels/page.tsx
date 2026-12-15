import type { Metadata } from "next";
import { aerialHotelsDataEn } from "@/data/v3/services/aerialHotelsDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aerialHotelsDataEn.meta.title,
  description: aerialHotelsDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/aerial/hotels",
    languages: {
      ru: "/v3/aerial/hotels",
      en: "/v3/en/aerial/hotels",
      "x-default": "/v3/aerial/hotels",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: aerialHotelsDataEn.meta.title,
    description: aerialHotelsDataEn.meta.description,
    url: "/v3/en/aerial/hotels",
    images: [
      {
        url: "/media/drone-service/webp/hotels-resorts-5.webp",
        width: 1600,
        height: 893,
        alt: aerialHotelsDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aerialHotelsDataEn.meta.title,
    description: aerialHotelsDataEn.meta.description,
    images: ["/media/drone-service/webp/hotels-resorts-5.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialHotelsEnPage() {
  return (
    <>
      <ServiceJsonLd data={aerialHotelsDataEn} locale="en" />
      <div data-v3-skin="aerial">
        <ServicePageTemplate data={aerialHotelsDataEn} locale="en" />
      </div>
    </>
  );
}
