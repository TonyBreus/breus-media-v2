"use client";

import React, { useEffect, useRef, useState } from "react";
import type { HomeCoverKey, HomeDirectionCover } from "@/data/v3/homeData";

const TONE_CLASSES: Record<HomeDirectionCover["fallbackTone"], string> = {
  dark: "bg-[#111214]",
  stone: "bg-[#EFEDE8]",
  warm: "bg-[#F2EDE6]",
  map: "bg-[#ECE9E2]",
};

function FallbackSvg({ coverKey }: { coverKey: HomeCoverKey }) {
  switch (coverKey) {
    case "estate3d":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#111214" />
          <g stroke="rgba(255,255,255,0.10)" strokeWidth="1">
            <line x1="60" y1="220" x2="240" y2="120" />
            <line x1="240" y1="120" x2="420" y2="220" />
            <line x1="120" y1="255" x2="300" y2="155" />
            <line x1="180" y1="155" x2="360" y2="255" />
          </g>
          <polygon
            points="170,220 240,180 310,220 240,260"
            fill="#1D1F24"
            stroke="rgba(255,255,255,0.22)"
          />
          <polygon
            points="170,150 240,110 310,150 240,190"
            fill="#25272D"
            stroke="rgba(255,255,255,0.28)"
          />
          <polygon
            points="170,185 240,145 310,185 240,225"
            fill="#C24E2A"
            fillOpacity="0.88"
            stroke="#D95D39"
          />
          <polygon
            points="170,115 240,75 310,115 240,155"
            fill="#2E3037"
            stroke="rgba(255,255,255,0.34)"
          />
          <rect x="342" y="84" width="94" height="52" rx="12" fill="#FFFFFF" />
          <rect x="356" y="100" width="44" height="7" rx="3.5" fill="#111214" />
          <circle cx="416" cy="103.5" r="4.5" fill="#1D9A55" />
          <rect x="356" y="116" width="62" height="5" rx="2.5" fill="#CFCBC3" />
        </svg>
      );

    case "sites":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#EFEDE8" />
          <rect x="58" y="46" width="330" height="222" rx="14" fill="rgba(17,18,20,0.06)" />
          <rect x="54" y="38" width="330" height="222" rx="14" fill="#FFFFFF" />
          <circle cx="74" cy="58" r="4" fill="#DFDDD5" />
          <circle cx="88" cy="58" r="4" fill="#DFDDD5" />
          <circle cx="102" cy="58" r="4" fill="#DFDDD5" />
          <line x1="54" y1="76" x2="384" y2="76" stroke="#EFEDE8" />
          <rect x="280" y="55" width="22" height="6" rx="3" fill="#DFDDD5" />
          <rect x="308" y="55" width="22" height="6" rx="3" fill="#DFDDD5" />
          <rect x="336" y="55" width="30" height="6" rx="3" fill="#111214" />
          <rect x="78" y="102" width="164" height="16" rx="4" fill="#111214" />
          <rect x="78" y="126" width="114" height="16" rx="4" fill="#111214" />
          <rect x="78" y="160" width="146" height="6" rx="3" fill="#CFCBC3" />
          <rect x="78" y="174" width="124" height="6" rx="3" fill="#CFCBC3" />
          <rect x="78" y="198" width="78" height="26" rx="13" fill="#C24E2A" />
          <rect x="260" y="98" width="100" height="126" rx="10" fill="#EFEDE8" />
          <path
            d="M260 204l30-36 22 24 18-14 30 26v10a10 10 0 0 1-10 10h-80a10 10 0 0 1-10-10z"
            fill="#D8D4CB"
          />
          <circle cx="336" cy="124" r="9" fill="#C24E2A" fillOpacity="0.88" />
          <rect x="348" y="114" width="94" height="170" rx="18" fill="#111214" />
          <rect x="354" y="120" width="82" height="158" rx="13" fill="#FFFFFF" />
          <rect x="364" y="140" width="52" height="8" rx="3" fill="#111214" />
          <rect x="364" y="154" width="38" height="8" rx="3" fill="#111214" />
          <rect x="364" y="174" width="60" height="5" rx="2.5" fill="#CFCBC3" />
          <rect x="364" y="184" width="50" height="5" rx="2.5" fill="#CFCBC3" />
          <rect x="364" y="198" width="62" height="44" rx="7" fill="#EFEDE8" />
          <rect x="364" y="252" width="42" height="14" rx="7" fill="#C24E2A" />
        </svg>
      );

    case "mascots":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#F2EDE6" />
          <rect x="36" y="34" width="300" height="232" rx="16" fill="#FFFFFF" fillOpacity="0.78" />
          <rect x="60" y="210" width="120" height="8" rx="4" fill="#E4E0D8" />
          <rect x="60" y="226" width="90" height="8" rx="4" fill="#E4E0D8" />
          <rect x="78" y="98" width="156" height="66" rx="22" fill="rgba(17,18,20,0.06)" />
          <rect x="74" y="94" width="156" height="66" rx="22" fill="#FFFFFF" />
          <path d="M206 152l26 22-6-26z" fill="#FFFFFF" />
          <circle cx="124" cy="127" r="6.5" fill="#111214" />
          <circle cx="152" cy="127" r="6.5" fill="#C24E2A" />
          <circle cx="180" cy="127" r="6.5" fill="#111214" />
          <path d="M250 310c0-66 36-96 80-96s80 30 80 96z" fill="#C24E2A" />
          <path
            d="M392 240c12-14 18-30 22-48"
            stroke="#C24E2A"
            strokeWidth="20"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="416" cy="184" r="13" fill="#D95D39" />
          <circle cx="330" cy="158" r="50" fill="#111214" />
          <ellipse cx="313" cy="152" rx="7" ry="9" fill="#FFFFFF" />
          <ellipse cx="347" cy="152" rx="7" ry="9" fill="#FFFFFF" />
          <circle cx="315" cy="155" r="3.5" fill="#111214" />
          <circle cx="349" cy="155" r="3.5" fill="#111214" />
          <path
            d="M314 176q16 13 32 0"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "calc":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#EFEDE8" />
          <rect x="114" y="36" width="260" height="240" rx="18" fill="rgba(17,18,20,0.05)" />
          <rect x="110" y="30" width="260" height="240" rx="18" fill="#FFFFFF" />
          <rect x="134" y="56" width="84" height="7" rx="3.5" fill="#A3A19B" />
          <rect x="134" y="80" width="136" height="22" rx="6" fill="#111214" />
          <rect x="134" y="130" width="212" height="6" rx="3" fill="#EFEDE8" />
          <rect x="134" y="130" width="128" height="6" rx="3" fill="#C24E2A" />
          <circle cx="262" cy="133" r="11" fill="#FFFFFF" stroke="#C24E2A" strokeWidth="3" />
          <rect x="134" y="150" width="24" height="5" rx="2.5" fill="#D5D2CB" />
          <rect x="322" y="150" width="24" height="5" rx="2.5" fill="#D5D2CB" />
          <rect x="134" y="174" width="64" height="28" rx="14" fill="#111214" />
          <rect x="148" y="185" width="36" height="6" rx="3" fill="#FFFFFF" />
          <rect x="206" y="174.5" width="64" height="27" rx="13.5" fill="none" stroke="#DAD7D0" />
          <rect x="220" y="185" width="36" height="6" rx="3" fill="#A3A19B" />
          <rect x="278" y="174.5" width="68" height="27" rx="13.5" fill="none" stroke="#DAD7D0" />
          <rect x="292" y="185" width="40" height="6" rx="3" fill="#A3A19B" />
          <rect x="134" y="222" width="212" height="30" rx="15" fill="#C24E2A" />
          <rect x="210" y="234" width="60" height="6" rx="3" fill="#FFFFFF" />
          <rect x="44" y="176" width="92" height="62" rx="14" fill="#111214" />
          <circle cx="66" cy="198" r="9" fill="#1D9A55" />
          <path
            d="M62 198l3 3 5-6"
            stroke="#FFFFFF"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="82" y="194" width="40" height="7" rx="3.5" fill="#FFFFFF" />
          <rect x="58" y="218" width="64" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
        </svg>
      );

    case "assist":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#111214" />
          <rect x="40" y="40" width="176" height="42" rx="16" fill="rgba(255,255,255,0.08)" />
          <rect x="56" y="54" width="112" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect x="56" y="66" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="92" y="96" width="172" height="42" rx="16" fill="#C24E2A" />
          <rect x="108" y="110" width="124" height="6" rx="3" fill="#FFFFFF" />
          <rect x="108" y="122" width="80" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
          <rect x="40" y="152" width="196" height="54" rx="16" fill="rgba(255,255,255,0.08)" />
          <rect x="56" y="166" width="150" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
          <rect x="56" y="178" width="120" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="56" y="189" width="88" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
          <rect x="40" y="220" width="66" height="30" rx="15" fill="rgba(255,255,255,0.08)" />
          <circle cx="59" cy="235" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="73" cy="235" r="3.5" fill="#FFFFFF" fillOpacity="0.5" />
          <circle cx="87" cy="235" r="3.5" fill="#FFFFFF" fillOpacity="0.3" />
          <path
            d="M346 84c32 0 26 66 56 66M346 150h56M346 216c32 0 26-66 56-66"
            stroke="rgba(255,255,255,0.3)"
            fill="none"
          />
          <circle cx="330" cy="84" r="17" fill="#1C1D20" stroke="rgba(255,255,255,0.35)" />
          <circle cx="330" cy="84" r="5" fill="#C24E2A" />
          <circle cx="330" cy="150" r="17" fill="#1C1D20" stroke="rgba(255,255,255,0.35)" />
          <path
            d="M323 150l5 5 9-10"
            stroke="#FFFFFF"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="330" cy="216" r="17" fill="#1C1D20" stroke="rgba(255,255,255,0.35)" />
          <rect x="322" y="209" width="16" height="14" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="322" y1="214" x2="338" y2="214" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="402" y="124" width="58" height="52" rx="12" fill="#FFFFFF" />
          <rect x="414" y="138" width="34" height="6" rx="3" fill="#111214" />
          <rect x="414" y="150" width="26" height="5" rx="2.5" fill="#BDBAB3" />
          <rect x="414" y="160" width="30" height="5" rx="2.5" fill="#BDBAB3" />
        </svg>
      );

    case "maps":
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#ECE9E2" />
          <g fill="#E1DDD4">
            <rect x="20" y="20" width="120" height="78" rx="6" />
            <rect x="214" y="16" width="100" height="86" rx="6" />
            <rect x="380" y="20" width="90" height="70" rx="6" />
            <rect x="218" y="152" width="120" height="60" rx="6" />
            <rect x="380" y="140" width="96" height="56" rx="6" />
          </g>
          <path d="M-10 254c90-30 150 26 250 2s160-48 250-22" stroke="#D3DCDF" strokeWidth="24" fill="none" />
          <path d="M-10 124c130-10 210 30 310 10s120-30 190-20" stroke="#FFFFFF" strokeWidth="13" fill="none" />
          <path d="M176 -10c-10 90 30 170 20 320" stroke="#FFFFFF" strokeWidth="10" fill="none" />
          <path d="M350 -10l26 320" stroke="#FFFFFF" strokeWidth="8" fill="none" />
          <ellipse cx="270" cy="160" rx="15" ry="4.5" fill="rgba(17,18,20,0.18)" />
          <path
            d="M270 64c-22 0-38 16-38 38 0 28 38 56 38 56s38-28 38-56c0-22-16-38-38-38z"
            fill="#C24E2A"
          />
          <circle cx="270" cy="101" r="12" fill="#FFFFFF" />
          <rect x="46" y="204" width="180" height="74" rx="14" fill="rgba(17,18,20,0.06)" />
          <rect x="44" y="200" width="180" height="74" rx="14" fill="#FFFFFF" />
          <rect x="58" y="214" width="98" height="8" rx="4" fill="#111214" />
          <circle cx="64" cy="238" r="5" fill="#C24E2A" />
          <circle cx="78" cy="238" r="5" fill="#C24E2A" />
          <circle cx="92" cy="238" r="5" fill="#C24E2A" />
          <circle cx="106" cy="238" r="5" fill="#C24E2A" />
          <circle cx="120" cy="238" r="5" fill="#C24E2A" />
          <rect x="136" y="234" width="24" height="8" rx="4" fill="#111214" />
          <rect x="58" y="254" width="112" height="5" rx="2.5" fill="#D5D2CB" />
        </svg>
      );

    case "ai_studio":
    case "aerial360":
    case "video":
    default:
      return (
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect width="480" height="300" fill="#EFEDE8" />
          <rect x="80" y="64" width="320" height="172" rx="16" fill="#FFFFFF" />
          <circle cx="240" cy="150" r="42" fill="#111214" />
          <circle cx="240" cy="150" r="16" fill="#C24E2A" />
        </svg>
      );
  }
}

export function V3HomeCover({
  cover,
  alt,
  className = "",
}: {
  cover: HomeDirectionCover;
  alt: string;
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgState, setImgState] = useState<"loading" | "loaded" | "error">(
    cover.hasExistingFile ? "loaded" : "loading"
  );

  useEffect(() => {
    if (cover.hasExistingFile) {
      setImgState("loaded");
      return;
    }
    const el = imgRef.current;
    if (el && el.complete) {
      setImgState(el.naturalWidth > 0 ? "loaded" : "error");
    }
  }, [cover.hasExistingFile, cover.src]);

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${TONE_CLASSES[cover.fallbackTone]} ${className}`}
    >
      <div className="absolute inset-0 h-full w-full">
        <FallbackSvg coverKey={cover.fallbackKey} />
      </div>

      {imgState !== "error" ? (
        <img
          ref={imgRef}
          src={cover.src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setImgState("loaded")}
          onError={() => setImgState("error")}
          className={`relative z-[1] h-full w-full object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.035] ${
            imgState === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
