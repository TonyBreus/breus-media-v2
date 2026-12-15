import type { Metadata } from "next";
import {
  tours360HotelsDataEn,
  tours360HotelsFormatsDataEn,
} from "@/data/v3/services/tours360HotelsDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";
import { HeroPanorama360 } from "@/components/v3/tours360/HeroPanorama360";
import { Tours360FormatsSection } from "@/components/v3/tours360/Tours360FormatsSection";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: tours360HotelsDataEn.meta.title,
  description: tours360HotelsDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/tours-360/hotels",
    languages: {
      ru: "/v3/tours-360/hotels",
      en: "/v3/en/tours-360/hotels",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: tours360HotelsDataEn.meta.title,
    description: tours360HotelsDataEn.meta.description,
    url: "/v3/en/tours-360/hotels",
    images: [
      {
        url: "/media/tours-360/demo-hotel-poster.webp",
        width: 1280,
        height: 720,
        alt: tours360HotelsDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: tours360HotelsDataEn.meta.title,
    description: tours360HotelsDataEn.meta.description,
    images: ["/media/tours-360/demo-hotel-poster.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3Tours360HotelsEnPage() {
  return (
    <>
      <ServiceJsonLd data={tours360HotelsDataEn} locale="en" />
      <div data-v3-skin="aerial">
        <ServicePageTemplate
          data={tours360HotelsDataEn}
          locale="en"
          heroVisualSlot={
            <HeroPanorama360
              alt={tours360HotelsDataEn.hero.imageAlt}
              hintText="360° Demo · Drag to explore"
              switcherAriaLabel="Switch 360° scenes"
              scenes={[
                {
                  id: "hotel",
                  label: "Hotel Suite",
                  panoramaSrc: "/media/tours-360/demo-hotel.webp",
                  posterSrc: "/media/tours-360/demo-hotel-poster.webp",
                  initialYaw: 75,
                },
                {
                  id: "lounge",
                  label: "Lobby & Lounge",
                  panoramaSrc: "/media/tours-360/demo-lounge.webp",
                  posterSrc: "/media/tours-360/demo-lounge-poster.webp",
                  initialYaw: 0,
                },
              ]}
            />
          }
          afterTariffsSlot={
            <Tours360FormatsSection data={tours360HotelsFormatsDataEn} />
          }
        />
      </div>
    </>
  );
}
