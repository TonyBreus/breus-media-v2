export const V3_LOCALIZED_ROUTES = [
  { ru: "/v3-preview", en: "/v3-preview/en" },
  { ru: "/v3/aerial", en: "/v3/en/aerial" },
  { ru: "/v3/aerial/real-estate", en: "/v3/en/aerial/real-estate" },
  { ru: "/v3/aerial/hotels", en: "/v3/en/aerial/hotels" },
  { ru: "/v3/aerial/restaurants", en: "/v3/en/aerial/restaurants" },
  { ru: "/v3/tours-360", en: "/v3/en/tours-360" },
  { ru: "/v3/tours-360/hotels", en: "/v3/en/tours-360/hotels" },
  { ru: "/v3/ai-studio", en: "/v3/en/ai-studio" },
] as const;

export type V3RouteLocale = "ru" | "en";

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function getLocalizedPath(
  pathname: string | null | undefined,
  targetLocale: V3RouteLocale
): string | null {
  if (!pathname) return null;
  const normalized = normalizePath(pathname);
  const match = V3_LOCALIZED_ROUTES.find(
    (entry) => entry.ru === normalized || entry.en === normalized
  );
  return match ? match[targetLocale] : null;
}

export function getRouteLocale(
  pathname: string | null | undefined
): V3RouteLocale | null {
  if (!pathname) return null;
  const normalized = normalizePath(pathname);
  if (
    normalized === "/v3-preview/en" ||
    normalized === "/v3/en" ||
    normalized.startsWith("/v3/en/")
  ) {
    return "en";
  }
  if (
    normalized === "/v3-preview" ||
    normalized === "/v3" ||
    normalized.startsWith("/v3/")
  ) {
    return "ru";
  }
  return null;
}

export function localizeInternalHref(
  href: string,
  locale: V3RouteLocale
): string {
  if (locale !== "en") return href;
  const hashIndex = href.indexOf("#");
  if (hashIndex !== -1) {
    const pathPart = href.slice(0, hashIndex);
    const hashPart = href.slice(hashIndex);
    const localizedPath = pathPart ? (getLocalizedPath(pathPart, "en") ?? pathPart) : "";
    return `${localizedPath}${hashPart}`;
  }
  return getLocalizedPath(href, "en") ?? href;
}
