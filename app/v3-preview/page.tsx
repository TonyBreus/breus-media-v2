import type { Metadata } from "next";
import { V3HomePage } from "@/components/v3/home/V3HomePage";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Breus Media — Цифровые продукты и контент для бизнеса",
  description:
    "3D-витрины недвижимости, сайты, онлайн-калькуляторы, фотоконтент интерьеров, аэросъёмка 4K и 360°-туры в Тбилиси и Грузии.",
  alternates: {
    canonical: "/v3-preview",
    languages: {
      ru: "/v3-preview",
      en: "/v3-preview/en",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: "Breus Media — Цифровые продукты и контент для бизнеса",
    description:
      "3D-витрины недвижимости, сайты, онлайн-калькуляторы, фотоконтент интерьеров, аэросъёмка 4K и 360°-туры в Тбилиси и Грузии.",
    url: "/v3-preview",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3PreviewPage() {
  return <V3HomePage locale="ru" />;
}
