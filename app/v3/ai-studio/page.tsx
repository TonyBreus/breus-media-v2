import type { Metadata } from "next";
import {
  aiStudioData,
  aiStudioHeroItems,
  aiStudioIndustryHubs,
  AI_STUDIO_MEDIA,
} from "@/data/v3/services/aiStudioData";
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
  title: aiStudioData.meta.title,
  description: aiStudioData.meta.description,
  alternates: {
    canonical: "/v3/ai-studio",
    languages: {
      ru: "/v3/ai-studio",
      en: "/v3/en/ai-studio",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Breus Media",
    locale: "ru_RU",
    title: aiStudioData.meta.title,
    description: aiStudioData.meta.description,
    url: "/v3/ai-studio",
    images: [
      {
        url: AI_STUDIO_MEDIA.heroApartment.after,
        width: 1280,
        height: 720,
        alt: aiStudioData.hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aiStudioData.meta.title,
    description: aiStudioData.meta.description,
    images: [AI_STUDIO_MEDIA.heroApartment.after],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AiStudioPage() {
  return (
    <>
      <ServiceJsonLd data={aiStudioData} locale="ru" />
      <ServicePageTemplate
        data={aiStudioData}
        locale="ru"
        heroVisualSlot={
          <HeroBeforeAfterShowcase
            items={aiStudioHeroItems}
            beforeLabel="До"
            afterLabel="После"
            hintText="Потяните шторку До / После"
            switcherAriaLabel="Выбор примера До и После"
            sliderAriaLabel="Сравнение До и После"
          />
        }
        tariffsSlot={<AiStudioBenchmarks locale="ru" />}
        scenariosSlot={
          <AiStudioIndustryHub
            heading={aiStudioData.scenarios.heading}
            hubs={aiStudioIndustryHubs}
            locale="ru"
          />
        }
      />
    </>
  );
}
