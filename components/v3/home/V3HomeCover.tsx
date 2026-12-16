import React from "react";
import type { HomeDirectionCover } from "@/data/v3/homeData";

const TONE_CLASSES: Record<HomeDirectionCover["fallbackTone"], string> = {
  dark: "bg-[#111214]",
  stone: "bg-[#EFEDE8]",
  warm: "bg-[#F2EDE6]",
  map: "bg-[#ECE9E2]",
};

export function V3HomeCover({
  cover,
  alt,
  className = "",
}: {
  cover: HomeDirectionCover;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${TONE_CLASSES[cover.fallbackTone]} ${className}`}
    >
      <img
        src={cover.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.035]"
      />
    </div>
  );
}
