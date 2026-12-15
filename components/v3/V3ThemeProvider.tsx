"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { getRouteLocale } from "@/data/v3/localeRoutes";
import type { V3Lang, V3ThemeMode } from "@/data/v3/siteMapConfig";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const THEME_STORAGE_KEY = "breus-v3-theme";
const LANG_STORAGE_KEY = "breus-v3-lang";

interface V3ThemeContextValue {
  theme: V3ThemeMode;
  setTheme: (next: V3ThemeMode) => void;
  toggleTheme: () => void;
  lang: V3Lang;
  setLang: (next: V3Lang) => void;
}

const V3ThemeContext = createContext<V3ThemeContextValue | null>(null);

export const V3_THEME_INIT_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('${THEME_STORAGE_KEY}');
    var mode = (t === 'dark' || t === 'light') ? t : 'light';
    document.documentElement.setAttribute('data-v3-theme', mode);
  } catch (e) {
    document.documentElement.setAttribute('data-v3-theme', 'light');
  }
})();
`;

const V3_ROOT_THEME_SYNC_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var mode=(t==='dark'||t==='light')?t:'light';var root=document.currentScript&&document.currentScript.parentElement;if(root){root.setAttribute('data-v3-theme',mode);}}catch(e){}})();`;

export function V3ThemeProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const routeLocale = getRouteLocale(pathname);

  const [theme, setThemeState] = useState<V3ThemeMode>("light");
  const [lang, setLangState] = useState<V3Lang>(routeLocale ?? "ru");

  useIsomorphicLayoutEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-v3-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-v3-theme", "light");
      }

      if (!routeLocale) {
        const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
        if (savedLang === "ru" || savedLang === "en") {
          setLangState(savedLang);
        }
      }
    } catch {
      document.documentElement.setAttribute("data-v3-theme", "light");
    }
  }, [routeLocale]);

  useEffect(() => {
    if (routeLocale) {
      setLangState(routeLocale);
    }
  }, [routeLocale]);

  const setTheme = useCallback((next: V3ThemeMode) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-v3-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const setLang = useCallback((next: V3Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const effectiveLang: V3Lang = routeLocale ?? lang;

  return (
    <V3ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        lang: effectiveLang,
        setLang,
      }}
    >
      <div
        data-v3-theme={theme}
        suppressHydrationWarning
        className="v3-root relative min-h-screen overflow-x-clip antialiased"
      >
        <script
          id="v3-theme-sync"
          dangerouslySetInnerHTML={{ __html: V3_ROOT_THEME_SYNC_SCRIPT }}
        />
        {children}
      </div>
    </V3ThemeContext.Provider>
  );
}

export function useV3Theme(): V3ThemeContextValue {
  const ctx = useContext(V3ThemeContext);
  if (!ctx) {
    throw new Error("useV3Theme must be used inside V3ThemeProvider");
  }
  return ctx;
}
