"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { applyPalette } from "@/lib/theme/applyPalette";
import {
  DEFAULT_PALETTE,
  THEME_STORAGE_KEY,
  isPaletteId,
  type PaletteId,
} from "@/lib/theme/palettes";

type ThemeContextValue = {
  palette: PaletteId;
  setPalette: (palette: PaletteId) => Promise<void>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredPalette(): PaletteId {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored && isPaletteId(stored) ? stored : DEFAULT_PALETTE;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { data: session, status, update } = useSession();
  const [palette, setPaletteState] = useState<PaletteId>(DEFAULT_PALETTE);

  const apply = useCallback((next: PaletteId) => {
    setPaletteState(next);
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    applyPalette(next);
  }, []);

  useLayoutEffect(() => {
    apply(readStoredPalette());
  }, [apply]);

  useEffect(() => {
    if (status !== "authenticated" || !session?.user.theme || !isPaletteId(session.user.theme)) {
      return;
    }
    apply(session.user.theme);
  }, [apply, session?.user.theme, status]);

  const setPalette = useCallback(
    async (next: PaletteId) => {
      apply(next);
      if (status === "authenticated") {
        await fetch("/api/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme: next }),
        });
        await update({ theme: next });
      }
    },
    [apply, status, update],
  );

  const value = useMemo(() => ({ palette, setPalette }), [palette, setPalette]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeController() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeController must be used within ThemeProvider");
  }
  return context;
}
