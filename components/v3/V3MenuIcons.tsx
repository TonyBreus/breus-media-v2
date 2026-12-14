import React, { useId } from "react";

export type V3MenuIconId =
  | "aerial-lens"
  | "orbit-360"
  | "cinema-reel"
  | "maps-pin-card"
  | "web-browser"
  | "ai-spark"
  | "cube-plan"
  | "orbital-mascot"
  | "proto-grid";

export type V3BrandBadgeId = "google-maps" | "youtube" | "instagram" | "ai";

export interface V3MenuIllustrationProps {
  iconId: V3MenuIconId;
  className?: string;
}

export function V3MenuIllustration({
  iconId,
  className = "h-7 w-7",
}: V3MenuIllustrationProps): React.JSX.Element {
  const uid = useId().replace(/:/g, "");

  switch (iconId) {
    case "aerial-lens":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`al-${uid}`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#E8BE5A" />
            </linearGradient>
          </defs>
          {/* Horizon sky arc */}
          <path
            d="M4.5 21.5C8.5 17.8 23.5 17.8 27.5 21.5"
            stroke="#5C9BF5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6.5 24.5C11 22 21 22 25.5 24.5"
            stroke="#E8BE5A"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Gimbal optical ring */}
          <circle
            cx="16"
            cy="13.5"
            r="6.2"
            fill="#5C9BF5"
            fillOpacity="0.14"
            stroke={`url(#al-${uid})`}
            strokeWidth="1.5"
          />
          {/* Crosshair ticks */}
          <path
            d="M16 5.2V8.2M16 18.8V21M7.7 13.5H10.5M21.5 13.5H24.3"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Center lens & altitude vector */}
          <circle cx="16" cy="13.5" r="2.1" fill="#E8BE5A" />
          <path
            d="M13.5 5.2L16 2.8L18.5 5.2"
            stroke="#E8BE5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "orbit-360":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`o360-${uid}`} x1="5" y1="6" x2="27" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34A853" />
              <stop offset="52%" stopColor="#5C9BF5" />
              <stop offset="100%" stopColor="#E8BE5A" />
            </linearGradient>
          </defs>
          {/* Meridian spherical shell */}
          <circle
            cx="16"
            cy="15.5"
            r="9.5"
            fill="#5C9BF5"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          {/* Equatorial 360 orbit ring */}
          <ellipse
            cx="16"
            cy="17"
            rx="12.2"
            ry="4.4"
            stroke={`url(#o360-${uid})`}
            strokeWidth="1.6"
          />
          {/* Secondary tilted ring */}
          <ellipse
            cx="16"
            cy="15.5"
            rx="5.2"
            ry="9.5"
            stroke="#5C9BF5"
            strokeOpacity="0.45"
            strokeWidth="1.15"
            strokeDasharray="2.5 2.5"
          />
          {/* Viewpoint pin */}
          <path
            d="M16 8.2C14.1 8.2 12.6 9.7 12.6 11.6C12.6 14 16 17.5 16 17.5C16 17.5 19.4 14 19.4 11.6C19.4 9.7 17.9 8.2 16 8.2Z"
            fill="#E8BE5A"
            stroke="#C99738"
            strokeWidth="1"
          />
          <circle cx="16" cy="11.5" r="1.35" fill="#15171C" />
        </svg>
      );

    case "cinema-reel":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`cr-${uid}`} x1="12" y1="7" x2="26" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="55%" stopColor="#DD2A7B" />
              <stop offset="100%" stopColor="#E8BE5A" />
            </linearGradient>
          </defs>
          {/* 16:9 widescreen frame */}
          <rect
            x="3.5"
            y="7.5"
            width="19"
            height="13"
            rx="3"
            fill="#5C9BF5"
            fillOpacity="0.14"
            stroke="#5C9BF5"
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          {/* 9:16 vertical short-form frame overlapping */}
          <rect
            x="16.5"
            y="5.5"
            width="11.5"
            height="20.5"
            rx="3"
            fill="var(--v3-menu-card-bg, #FFFFFF)"
            stroke={`url(#cr-${uid})`}
            strokeWidth="1.55"
          />
          {/* Play prism */}
          <path
            d="M10.5 11.6L15 14L10.5 16.4V11.6Z"
            fill="#E8BE5A"
          />
          <path
            d="M21 13.4L24.5 15.6L21 17.8V13.4Z"
            fill={`url(#cr-${uid})`}
          />
          {/* Timeline dot */}
          <circle cx="22.25" cy="22.5" r="1" fill="#E8BE5A" />
        </svg>
      );

    case "maps-pin-card":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Location glass card */}
          <rect
            x="4"
            y="8"
            width="20"
            height="18"
            rx="4"
            fill="#4285F4"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.35"
          />
          {/* Route curve */}
          <path
            d="M7.5 21.5C10.5 21.5 11.5 16.5 15 16.5C17.5 16.5 18.2 19 20.5 19"
            stroke="#4285F4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 2.2"
          />
          {/* Card rating bar */}
          <path
            d="M7.5 12.5H13.5"
            stroke="#FBBC04"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Prominent location pin */}
          <path
            d="M22.5 5C19.46 5 17 7.46 17 10.5C17 14.6 22.5 20.2 22.5 20.2C22.5 20.2 28 14.6 28 10.5C28 7.46 25.54 5 22.5 5Z"
            fill="#EA4335"
          />
          <path
            d="M22.5 5C25.54 5 28 7.46 28 10.5C28 12.1 27.1 13.8 26 15.4L22.5 10.5V5Z"
            fill="#4285F4"
          />
          <path
            d="M17.4 12.3C18.4 14.7 22.5 20.2 22.5 20.2C22.5 20.2 25 17.1 26.5 14.7L22.5 11.2L17.4 12.3Z"
            fill="#34A853"
          />
          <circle cx="22.5" cy="10.4" r="2.1" fill="#FFFFFF" />
        </svg>
      );

    case "web-browser":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`wb-${uid}`} x1="4" y1="6" x2="27" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5C9BF5" />
              <stop offset="100%" stopColor="#9D8DF1" />
            </linearGradient>
          </defs>
          {/* Browser glass frame */}
          <rect
            x="4"
            y="6"
            width="23"
            height="18"
            rx="4"
            fill="#5C9BF5"
            fillOpacity="0.11"
            stroke={`url(#wb-${uid})`}
            strokeWidth="1.45"
          />
          {/* Top toolbar divider */}
          <path
            d="M4 11H27"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <circle cx="7.5" cy="8.5" r="0.9" fill="#EA4335" />
          <circle cx="10.3" cy="8.5" r="0.9" fill="#FBBC04" />
          <circle cx="13.1" cy="8.5" r="0.9" fill="#34A853" />
          {/* Layout blocks */}
          <rect x="7" y="13.8" width="9" height="6.8" rx="1.6" fill="#E8BE5A" fillOpacity="0.32" stroke="#E8BE5A" strokeWidth="1.1" />
          <path d="M18.5 15H23.5M18.5 18.2H22" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.35" strokeLinecap="round" />
          {/* Cursor pointer + ray */}
          <path
            d="M21 19L23 27.2L25 24.4L28.2 24.1L21 19Z"
            fill="#E8BE5A"
            stroke="#15171C"
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ai-spark":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id={`ais-${uid}`} x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#E8BE5A" />
            </linearGradient>
          </defs>
          {/* Split before/after room frame */}
          <rect
            x="4.5"
            y="6.5"
            width="23"
            height="19"
            rx="4"
            fill="#60A5FA"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.35"
          />
          <path
            d="M16 6.5V25.5"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.15"
            strokeDasharray="2.5 2.5"
          />
          {/* Empty room corner left */}
          <path
            d="M8 20L12.5 17.5V11"
            stroke="currentColor"
            strokeOpacity="0.42"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Staged warm block right */}
          <rect x="18.5" y="16" width="5.5" height="5" rx="1.3" fill="#E8BE5A" fillOpacity="0.4" stroke="#E8BE5A" strokeWidth="1.1" />
          {/* Gemini 4-point refractive star */}
          <path
            d="M16 9.2C16.5 13 17.5 14 21.3 14.5C17.5 15 16.5 16 16 19.8C15.5 16 14.5 15 10.7 14.5C14.5 14 15.5 13 16 9.2Z"
            fill={`url(#ais-${uid})`}
          />
          <circle cx="24.5" cy="9.5" r="1.2" fill="#E8BE5A" />
        </svg>
      );

    case "cube-plan":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* Isometric floor diamond */}
          <path
            d="M16 6.5L27 12.8L16 19.2L5 12.8L16 6.5Z"
            fill="#5C9BF5"
            fillOpacity="0.16"
            stroke="#5C9BF5"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Left extruded wall */}
          <path
            d="M5 12.8V19.6L16 26V19.2L5 12.8Z"
            fill="#E8BE5A"
            fillOpacity="0.24"
            stroke="#E8BE5A"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Right extruded wall */}
          <path
            d="M27 12.8V19.6L16 26V19.2L27 12.8Z"
            fill="#9D8DF1"
            fillOpacity="0.2"
            stroke="#9D8DF1"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Internal room partition */}
          <path
            d="M11 16L16.5 12.8L21.5 15.7"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "orbital-mascot":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <radialGradient id={`om-${uid}`} cx="42%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#E8BE5A" />
            </radialGradient>
          </defs>
          {/* Dual tilted orbital halos */}
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="5"
            transform="rotate(-24 16 16)"
            stroke="#5C9BF5"
            strokeOpacity="0.72"
            strokeWidth="1.35"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.5"
            transform="rotate(28 16 16)"
            stroke="#E8BE5A"
            strokeOpacity="0.82"
            strokeWidth="1.35"
          />
          {/* Central glass sphere */}
          <circle
            cx="16"
            cy="16"
            r="6.8"
            fill="#A78BFA"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.25"
          />
          {/* Iris + pupil */}
          <circle cx="16" cy="16" r="3.6" fill={`url(#om-${uid})`} />
          <circle cx="16" cy="16" r="1.45" fill="#0E121B" />
          <circle cx="14.9" cy="14.9" r="0.75" fill="#FFFFFF" />
        </svg>
      );

    case "proto-grid":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          {/* 2x2 modular bento grid */}
          <rect
            x="4.5"
            y="4.5"
            width="10"
            height="10"
            rx="2.6"
            fill="#5C9BF5"
            fillOpacity="0.18"
            stroke="#5C9BF5"
            strokeWidth="1.35"
          />
          <rect
            x="17.5"
            y="4.5"
            width="10"
            height="10"
            rx="2.6"
            fill="#E8BE5A"
            fillOpacity="0.28"
            stroke="#E8BE5A"
            strokeWidth="1.45"
          />
          <rect
            x="4.5"
            y="17.5"
            width="10"
            height="10"
            rx="2.6"
            fill="#9D8DF1"
            fillOpacity="0.16"
            stroke="#9D8DF1"
            strokeWidth="1.35"
          />
          <rect
            x="17.5"
            y="17.5"
            width="10"
            height="10"
            rx="2.6"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.3"
          />
          {/* Active gold node */}
          <circle cx="22.5" cy="9.5" r="2" fill="#E8BE5A" />
          <path d="M8 9.5H11M8 22.5H11" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

export interface V3BrandBadgeProps {
  badgeId: V3BrandBadgeId;
  className?: string;
}

export function V3BrandBadge({
  badgeId,
  className = "",
}: V3BrandBadgeProps): React.JSX.Element {
  const uid = useId().replace(/:/g, "");
  const pillBase = `inline-flex h-[18px] shrink-0 items-center justify-center gap-1 rounded-full bg-white/92 px-1.5 text-[#15171C] ring-1 ring-black/8 shadow-xs ${className}`;

  switch (badgeId) {
    case "google-maps":
      return (
        <span aria-hidden="true" className={pillBase}>
          <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 shrink-0">
            <path
              d="M8 1.4C5.24 1.4 3 3.64 3 6.4C3 7.62 3.45 8.85 4.22 9.95L8 6.4V1.4Z"
              fill="#EA4335"
            />
            <path
              d="M8 1.4V6.4L11.78 9.95C12.55 8.85 13 7.62 13 6.4C13 3.64 10.76 1.4 8 1.4Z"
              fill="#4285F4"
            />
            <path
              d="M4.22 9.95C5.25 11.42 6.84 13.08 8 14.6L8 6.4L4.22 9.95Z"
              fill="#FBBC04"
            />
            <path
              d="M8 6.4V14.6C9.16 13.08 10.75 11.42 11.78 9.95L8 6.4Z"
              fill="#34A853"
            />
            <circle cx="8" cy="6.3" r="1.95" fill="#FFFFFF" />
          </svg>
        </span>
      );

    case "youtube":
      return (
        <span aria-hidden="true" className={pillBase}>
          <svg viewBox="0 0 18 14" fill="none" className="h-2.5 w-3.5 shrink-0">
            <rect x="0.5" y="0.8" width="17" height="12.4" rx="3.4" fill="#FF0000" />
            <path d="M7.2 4.3L12.1 7L7.2 9.7V4.3Z" fill="#FFFFFF" />
          </svg>
        </span>
      );

    case "instagram":
      return (
        <span aria-hidden="true" className={pillBase}>
          <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 shrink-0">
            <defs>
              <linearGradient id={`ig-${uid}`} x1="2" y1="14" x2="14" y2="2" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F58529" />
                <stop offset="50%" stopColor="#DD2A7B" />
                <stop offset="100%" stopColor="#8134AF" />
              </linearGradient>
            </defs>
            <rect x="1.5" y="1.5" width="13" height="13" rx="3.8" fill={`url(#ig-${uid})`} />
            <rect x="4" y="4" width="8" height="8" rx="2.3" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="8" cy="8" r="1.8" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="10.6" cy="5.4" r="0.65" fill="#FFFFFF" />
          </svg>
        </span>
      );

    case "ai":
      return (
        <span role="img" aria-label="AI" className={pillBase}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-2.5 w-2.5 shrink-0">
            <defs>
              <linearGradient id={`aib-${uid}`} x1="2" y1="2" x2="14" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="52%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#E8BE5A" />
              </linearGradient>
            </defs>
            <path
              d="M8 1.2C8.65 5.6 10.4 7.35 14.8 8C10.4 8.65 8.65 10.4 8 14.8C7.35 10.4 5.6 8.65 1.2 8C5.6 7.35 7.35 5.6 8 1.2Z"
              fill={`url(#aib-${uid})`}
            />
          </svg>
          <span aria-hidden="true" className="text-[9.5px] leading-none font-bold tracking-[0.04em] text-[#15171C]">
            AI
          </span>
        </span>
      );
  }
}
