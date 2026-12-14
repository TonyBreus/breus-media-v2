import type { Metadata } from "next";
import { aerialData } from "@/data/v3/services/aerialData";
import { ServicePageTemplate } from "@/components/v3/ServicePageTemplate";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";

export const metadata: Metadata = {
  title: aerialData.meta.title,
  description: aerialData.meta.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3AerialPage() {
  return (
    <>
      <ServiceJsonLd data={aerialData} />
      <ServicePageTemplate data={aerialData} />
    </>
  );
}
