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
import { useSession } from "next-auth/react";
import i18n from "@/i18n/config";
import {
  applyDocumentLocale,
  persistLocale,
  readStoredLocale,
} from "@/i18n/settings";
import { isLocale, type Locale } from "@/types/domain";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => Promise<void>;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { data: session, status, update } = useSession();
  const [locale, setLocaleState] = useState<Locale>("fa");

  const applyLocale = useCallback(async (next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
    applyDocumentLocale(next);
    await i18n.changeLanguage(next);
  }, []);

  useEffect(() => {
    void applyLocale(readStoredLocale());
  }, [applyLocale]);

  useEffect(() => {
    if (status !== "authenticated" || !session?.user.locale || !isLocale(session.user.locale)) {
      return;
    }
    void applyLocale(session.user.locale);
  }, [applyLocale, session?.user.locale, status]);

  const setLocale = useCallback(
    async (next: Locale) => {
      await applyLocale(next);
      if (status === "authenticated") {
        await fetch("/api/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale: next }),
        });
        await update({ locale: next });
      }
    },
    [applyLocale, status, update],
  );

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
