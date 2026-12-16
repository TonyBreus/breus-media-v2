import type { Metadata } from "next";
import { V3HomePage } from "@/components/v3/home/V3HomePage";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Breus Media — Digital Products and Content for Business",
  description:
    "3D real estate showcases, business websites, calculators, interior content, 4K aerial filming, and 360° tours in Tbilisi and across Georgia.",
  alternates: {
    canonical: "/v3-preview/en",
    languages: {
      ru: "/v3-preview",
      en: "/v3-preview/en",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: "Breus Media — Digital Products and Content for Business",
    description:
      "3D real estate showcases, business websites, calculators, interior content, 4K aerial filming, and 360° tours in Tbilisi and across Georgia.",
    url: "/v3-preview/en",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3PreviewEnPage() {
  return <V3HomePage locale="en" />;
}
