"use client";

import { useTranslation } from "react-i18next";
import { useCalendarController } from "@/components/providers/CalendarProvider";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { formatIsoDate } from "@/lib/calendar/format";

export function useDateLabel() {
  const { t } = useTranslation();
  const { locale } = useLocaleController();
  const { calendar } = useCalendarController();
  const monthNames = {
    jalali: t("months.jalali", { returnObjects: true }) as string[],
    gregorian: t("months.gregorian", { returnObjects: true }) as string[],
  };

  return (iso: string) => formatIsoDate(iso, locale, calendar, monthNames);
}
