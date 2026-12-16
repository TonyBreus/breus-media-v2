import React from "react";
import { HOME_UI_COPY, type HomeLocale } from "@/data/v3/homeData";

export function V3HomeStudioMaps({ locale }: { locale: HomeLocale }) {
  const copy = HOME_UI_COPY.studio;

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:gap-4">
      {/* Card 1: Georgia map */}
      <div className="flex flex-col justify-between rounded-[20px] border border-[#111214]/[0.07] bg-white p-5">
        <div className="relative flex h-[116px] items-center justify-center overflow-hidden rounded-[14px] bg-[#F7F6F3] px-4">
          <svg
            viewBox="0 0 240 120"
            className="h-full w-full max-w-[220px]"
            aria-hidden="true"
          >
            {/* Subtle coordinate lines */}
            <g stroke="rgba(17,18,20,0.06)" strokeWidth="1">
              <line x1="0" y1="30" x2="240" y2="30" />
              <line x1="0" y1="60" x2="240" y2="60" />
              <line x1="0" y1="90" x2="240" y2="90" />
              <line x1="60" y1="0" x2="60" y2="120" />
              <line x1="120" y1="0" x2="120" y2="120" />
              <line x1="180" y1="0" x2="180" y2="120" />
            </g>
            {/* Minimalist stylized Georgia silhouette */}
            <path
              d="M28 54 C42 36, 68 24, 96 30 C118 35, 134 28, 158 36 C178 43, 198 52, 212 64 C216 70, 206 82, 192 84 C174 87, 156 92, 134 88 C112 84, 90 92, 68 86 C48 81, 32 72, 28 54 Z"
              fill="#EFEDE8"
              stroke="rgba(17,18,20,0.18)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Route arcs across Georgia */}
            <path
              d="M64 62 Q108 46 154 64"
              fill="none"
              stroke="rgba(194,78,42,0.45)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path
              d="M154 64 Q178 58 194 68"
              fill="none"
              stroke="rgba(194,78,42,0.45)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {/* Tbilisi anchor pin */}
            <circle cx="154" cy="64" r="10" fill="rgba(194,78,42,0.16)" />
            <circle cx="154" cy="64" r="4.5" fill="#C24E2A" />
            {/* Regional secondary nodes */}
            <circle cx="64" cy="62" r="3" fill="#111214" fillOpacity="0.45" />
            <circle cx="194" cy="68" r="3" fill="#111214" fillOpacity="0.45" />
          </svg>
        </div>

        <div className="mt-4">
          <h3 className="text-[16px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111214]">
            {copy.mapGeorgiaTitle[locale]}
          </h3>
          <p className="mt-1 text-[13.5px] leading-[1.4] text-[#5C5F66]">
            {copy.mapGeorgiaSub[locale]}
          </p>
        </div>
      </div>

      {/* Card 2: Global online map */}
      <div className="flex flex-col justify-between rounded-[20px] border border-[#111214]/[0.07] bg-white p-5">
        <div className="relative flex h-[116px] items-center justify-center overflow-hidden rounded-[14px] bg-[#F7F6F3] px-4">
          <svg
            viewBox="0 0 240 120"
            className="h-full w-full max-w-[220px]"
            aria-hidden="true"
          >
            {/* Globe outer circle & meridians */}
            <circle
              cx="120"
              cy="60"
              r="42"
              fill="#EFEDE8"
              stroke="rgba(17,18,20,0.18)"
              strokeWidth="1.5"
            />
            <ellipse
              cx="120"
              cy="60"
              rx="22"
              ry="42"
              fill="none"
              stroke="rgba(17,18,20,0.12)"
              strokeWidth="1.2"
            />
            <line
              x1="78"
              y1="60"
              x2="162"
              y2="60"
              stroke="rgba(17,18,20,0.12)"
              strokeWidth="1.2"
            />
            <path
              d="M84 42 Q120 50 156 42"
              fill="none"
              stroke="rgba(17,18,20,0.12)"
              strokeWidth="1.2"
            />
            <path
              d="M84 78 Q120 70 156 78"
              fill="none"
              stroke="rgba(17,18,20,0.12)"
              strokeWidth="1.2"
            />
            {/* Connection arcs */}
            <path
              d="M96 52 Q120 26 148 48"
              fill="none"
              stroke="#C24E2A"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <path
              d="M148 48 Q132 78 102 74"
              fill="none"
              stroke="rgba(194,78,42,0.5)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle cx="148" cy="48" r="8" fill="rgba(194,78,42,0.16)" />
            <circle cx="148" cy="48" r="4" fill="#C24E2A" />
            <circle cx="96" cy="52" r="3" fill="#111214" fillOpacity="0.6" />
            <circle cx="102" cy="74" r="3" fill="#111214" fillOpacity="0.6" />
          </svg>
        </div>

        <div className="mt-4">
          <h3 className="text-[16px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111214]">
            {copy.mapWorldTitle[locale]}
          </h3>
          <p className="mt-1 text-[13.5px] leading-[1.4] text-[#5C5F66]">
            {copy.mapWorldSub[locale]}
          </p>
        </div>
      </div>
    </div>
  );
}
