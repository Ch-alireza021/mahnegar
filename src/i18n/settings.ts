import { defaultCalendarForLocale, isLocale, type Locale } from "@/types/domain";

export const DEFAULT_LOCALE: Locale = "fa";
export const LOCALE_STORAGE_KEY = "mahnegar.locale";
export const CALENDAR_STORAGE_KEY = "mahnegar.calendar";

export function readStoredLocale(): Locale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored && isLocale(stored) ? stored : DEFAULT_LOCALE;
}

export function persistLocale(locale: Locale) {
  window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
}

export function applyDocumentLocale(locale: Locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "fa" ? "rtl" : "ltr";
}

export function fallbackCalendar(locale: Locale) {
  return defaultCalendarForLocale(locale);
}
