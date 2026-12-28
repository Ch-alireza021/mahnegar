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
import { defaultCalendarForLocale, isLocale, type Locale } from "@/types/domain";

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
    document.title = i18n.t("meta.title");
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
      const manualCalendar = window.localStorage.getItem("mahnegar.calendar.manual") === "1";
      const nextCalendar = manualCalendar
        ? undefined
        : defaultCalendarForLocale(next);
      if (nextCalendar) {
        window.localStorage.setItem("mahnegar.calendar", nextCalendar);
      }
      if (status === "authenticated") {
        await fetch("/api/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale: next, calendar: nextCalendar }),
        });
        await update({ locale: next, calendar: nextCalendar });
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
