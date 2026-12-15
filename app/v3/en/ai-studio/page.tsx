import type { Metadata } from "next";
import { AI_STUDIO_MEDIA } from "@/data/v3/services/aiStudioData";
import {
  aiStudioDataEn,
  aiStudioHeroItemsEn,
  aiStudioIndustryHubsEn,
} from "@/data/v3/services/aiStudioDataEn";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";
import { HeroBeforeAfterShowcase } from "@/components/v3/HeroBeforeAfterShowcase";
import { AiStudioBenchmarks } from "@/components/v3/AiStudioBenchmarks";
import { AiStudioIndustryHub } from "@/components/v3/AiStudioIndustryHub";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://breus.media"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: aiStudioDataEn.meta.title,
  description: aiStudioDataEn.meta.description,
  alternates: {
    canonical: "/v3/en/ai-studio",
    languages: {
      ru: "/v3/ai-studio",
      en: "/v3/en/ai-studio",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "en_US",
    title: aiStudioDataEn.meta.title,
    description: aiStudioDataEn.meta.description,
    url: "/v3/en/ai-studio",
    images: [
      {
        url: AI_STUDIO_MEDIA.heroApartment.after,
        width: 1280,
        height: 720,
        alt: aiStudioDataEn.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aiStudioDataEn.meta.title,
    description: aiStudioDataEn.meta.description,
    images: [AI_STUDIO_MEDIA.heroApartment.after],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AiStudioEnPage() {
  return (
    <>
      <ServiceJsonLd data={aiStudioDataEn} locale="en" />
      <ServicePageTemplate
        data={aiStudioDataEn}
        locale="en"
        heroVisualSlot={
          <HeroBeforeAfterShowcase
            items={aiStudioHeroItemsEn}
            beforeLabel="Before"
            afterLabel="After"
            hintText="Drag Before / After curtain"
            switcherAriaLabel="Switch Before and After showcase niche"
            sliderAriaLabel="Before and After comparison slider"
          />
        }
        tariffsSlot={<AiStudioBenchmarks locale="en" />}
        scenariosSlot={
          <AiStudioIndustryHub
            heading={aiStudioDataEn.scenarios.heading}
            hubs={aiStudioIndustryHubsEn}
            locale="en"
          />
        }
      />
    </>
  );
}
