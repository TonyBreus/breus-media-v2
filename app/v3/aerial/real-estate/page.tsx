import type { Metadata } from "next";
import { aerialRealEstateData } from "@/data/v3/services/aerialRealEstateData";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

export const metadata: Metadata = {
  title: aerialRealEstateData.meta.title,
  description: aerialRealEstateData.meta.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialRealEstatePage() {
  return (
    <>
      <ServiceJsonLd data={aerialRealEstateData} />
      <ServicePageTemplate data={aerialRealEstateData} />
    </>
  );
}
