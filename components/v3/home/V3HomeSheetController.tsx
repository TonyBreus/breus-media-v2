"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { HOME_ALL_ITEMS, type HomeLocale } from "@/data/v3/homeData";
import { V3HomeSheet } from "./V3HomeSheet";

interface V3HomeSheetContextValue {
  activeSheetId: string | null;
  openSheet: (id: string) => void;
}

const V3HomeSheetContext = createContext<V3HomeSheetContextValue | null>(null);

const EXPANDABLE_ITEMS = HOME_ALL_ITEMS.filter(
  (item) => item.children && item.children.length > 0
);

export function V3HomeSheetProvider({
  locale,
  children,
}: {
  locale: HomeLocale;
  children: React.ReactNode;
}) {
  const [activeSheetId, setActiveSheetId] = useState<string | null>(null);

  const openSheet = useCallback((id: string) => {
    setActiveSheetId(id);
  }, []);

  const closeSheet = useCallback(() => {
    setActiveSheetId(null);
  }, []);

  return (
    <V3HomeSheetContext.Provider value={{ activeSheetId, openSheet }}>
      {children}
      <V3HomeSheet
        activeItemId={activeSheetId}
        onClose={closeSheet}
        locale={locale}
        items={EXPANDABLE_ITEMS}
      />
    </V3HomeSheetContext.Provider>
  );
}

export function V3HomeSheetTrigger({
  itemId,
  label,
}: {
  itemId: string;
  label: string;
}) {
  const ctx = useContext(V3HomeSheetContext);
  if (!ctx) {
    throw new Error("V3HomeSheetTrigger must be used inside V3HomeSheetProvider");
  }
  const { activeSheetId, openSheet } = ctx;

  return (
    <button
      type="button"
      onClick={() => openSheet(itemId)}
      aria-haspopup="dialog"
      aria-controls="v3-home-sheet"
      aria-expanded={activeSheetId === itemId}
      aria-label={label}
      className="v3-focus-ring absolute inset-0 z-[5] cursor-pointer rounded-[inherit]"
    />
  );
}
