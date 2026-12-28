"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import i18n from "@/i18n/config";
import {
  applyDocumentLocale,
  persistLocale,
  readStoredLocale,
} from "@/i18n/settings";
import type { Locale } from "@/types/domain";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => Promise<void>;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fa");

  useEffect(() => {
    const stored = readStoredLocale();
    setLocaleState(stored);
    void i18n.changeLanguage(stored);
    applyDocumentLocale(stored);
  }, []);

  const setLocale = useCallback(async (next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
    applyDocumentLocale(next);
    await i18n.changeLanguage(next);
  }, []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleController() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocaleController must be used within LocaleProvider");
  }
  return context;
}
