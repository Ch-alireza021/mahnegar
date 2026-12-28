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
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { CALENDAR_STORAGE_KEY } from "@/i18n/settings";
import {
  defaultCalendarForLocale,
  isCalendarSystem,
  type CalendarSystem,
} from "@/types/domain";

const MANUAL_KEY = "mahnegar.calendar.manual";

type CalendarContextValue = {
  calendar: CalendarSystem;
  setCalendar: (calendar: CalendarSystem, manual?: boolean) => Promise<void>;
};

const CalendarContext = createContext<CalendarContextValue | null>(null);

function readStoredCalendar(): CalendarSystem | null {
  const stored = window.localStorage.getItem(CALENDAR_STORAGE_KEY);
  return stored && isCalendarSystem(stored) ? stored : null;
}

export function CalendarProvider({ children }: { children: ReactNode }) {
  const { locale } = useLocaleController();
  const { data: session, status, update } = useSession();
  const [calendar, setCalendarState] = useState<CalendarSystem>("jalali");

  const applyCalendar = useCallback((next: CalendarSystem, manual: boolean) => {
    setCalendarState(next);
    window.localStorage.setItem(CALENDAR_STORAGE_KEY, next);
    window.localStorage.setItem(MANUAL_KEY, manual ? "1" : "0");
  }, []);

  useEffect(() => {
    const stored = readStoredCalendar();
    const manual = window.localStorage.getItem(MANUAL_KEY) === "1";
    applyCalendar(stored ?? defaultCalendarForLocale(locale), manual);
  }, [applyCalendar, locale]);

  useEffect(() => {
    if (status === "authenticated" && session?.user.calendar && isCalendarSystem(session.user.calendar)) {
      applyCalendar(session.user.calendar, true);
    }
  }, [applyCalendar, session?.user.calendar, status]);

  useEffect(() => {
    const manual = window.localStorage.getItem(MANUAL_KEY) === "1";
    if (!manual) {
      applyCalendar(defaultCalendarForLocale(locale), false);
    }
  }, [applyCalendar, locale]);

  const setCalendar = useCallback(
    async (next: CalendarSystem, manual = true) => {
      applyCalendar(next, manual);
      if (status === "authenticated") {
        await fetch("/api/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ calendar: next }),
        });
        await update({ calendar: next });
      }
    },
    [applyCalendar, status, update],
  );

  const value = useMemo(() => ({ calendar, setCalendar }), [calendar, setCalendar]);
  return <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>;
}

export function useCalendarController() {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error("useCalendarController must be used within CalendarProvider");
  }
  return context;
}
