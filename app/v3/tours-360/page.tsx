import type { Metadata } from "next";
import { tours360Data } from "@/data/v3/services/tours360Data";
import { ServiceJsonLd } from "@/components/v3/ServiceJsonLd";
import { Tours360View } from "@/components/v3/tours360/Tours360View";

export const metadata: Metadata = {
  title: tours360Data.meta.title,
  description: tours360Data.meta.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3Tours360Page() {
  return (
    <>
      <ServiceJsonLd data={tours360Data} />
      <Tours360View data={tours360Data} />
    </>
  );
}
