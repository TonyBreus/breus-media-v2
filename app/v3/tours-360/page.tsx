import type { Metadata } from "next";
import { tours360Data, tours360FormatsData } from "@/data/v3/services/tours360Data";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";
import { HeroPanorama360 } from "@/components/v3/tours360/HeroPanorama360";
import { Tours360FormatsSection } from "@/components/v3/tours360/Tours360FormatsSection";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: tours360Data.meta.title,
  description: tours360Data.meta.description,
  alternates: {
    canonical: "/v3/tours-360",
    languages: {
      ru: "/v3/tours-360",
      en: "/v3/en/tours-360",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: tours360Data.meta.title,
    description: tours360Data.meta.description,
    url: "/v3/tours-360",
    images: [
      {
        url: "/media/tours-360/demo-lounge-poster.webp",
        width: 1280,
        height: 720,
        alt: tours360Data.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: tours360Data.meta.title,
    description: tours360Data.meta.description,
    images: ["/media/tours-360/demo-lounge-poster.webp"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3Tours360Page() {
  return (
    <>
      <ServiceJsonLd data={tours360Data} locale="ru" />
      <ServicePageTemplate
        data={tours360Data}
        locale="ru"
        heroVisualSlot={
          <HeroPanorama360
            alt={tours360Data.hero.imageAlt}
            hintText="Демо 360° · Покрутите"
            switcherAriaLabel="Выбор 360°-сцены"
            scenes={[
              {
                id: "lounge",
                label: "Лаунж",
                panoramaSrc: "/media/tours-360/demo-lounge.webp",
                posterSrc: "/media/tours-360/demo-lounge-poster.webp",
                initialYaw: 0,
              },
              {
                id: "hotel",
                label: "Номер отеля",
                panoramaSrc: "/media/tours-360/demo-hotel.webp",
                posterSrc: "/media/tours-360/demo-hotel-poster.webp",
                initialYaw: 75,
              },
            ]}
          />
        }
        afterTariffsSlot={<Tours360FormatsSection data={tours360FormatsData} />}
      />
    </>
  );
}
