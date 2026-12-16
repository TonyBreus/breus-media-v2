import React from "react";
import Image from "next/image";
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
  priority = false,
  className = "",
}: {
  cover: HomeDirectionCover;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${TONE_CLASSES[cover.fallbackTone]} ${className}`}
    >
      <Image
        src={cover.src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
        priority={priority}
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.035]"
      />
    </div>
  );
}
