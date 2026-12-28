import { parseIsoDate, toIsoDate } from "@/lib/calendar/iso";
import type { CalendarDayCell, CalendarFormatter, MonthCursor } from "@/lib/calendar/types";
import type { Locale } from "@/types/domain";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export const gregorianFormatter: CalendarFormatter = {
  system: "gregorian",
  weekdayIndex(iso) {
    return parseIsoDate(iso).getUTCDay();
  },
  toMonthCursor(iso) {
    const date = parseIsoDate(iso);
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
  },
  shiftMonth(cursor, amount) {
    const date = new Date(Date.UTC(cursor.year, cursor.month - 1 + amount, 1));
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 };
  },
  buildMonthGrid(cursor) {
    const firstIso = `${cursor.year}-${pad(cursor.month)}-01`;
    const firstWeekday = this.weekdayIndex(firstIso);
    const startOffset = firstWeekday;
    const daysInMonth = new Date(Date.UTC(cursor.year, cursor.month, 0)).getUTCDate();
    const cells: CalendarDayCell[] = [];

    for (let index = 0; index < 42; index += 1) {
      const dayNumber = index - startOffset + 1;
      const date = new Date(Date.UTC(cursor.year, cursor.month - 1, dayNumber));
      cells.push({
        iso: toIsoDate(date),
        day: date.getUTCDate(),
        inCurrentMonth: dayNumber >= 1 && dayNumber <= daysInMonth,
      });
    }

    return cells;
  },
  formatDay(iso, locale) {
    const date = parseIsoDate(iso);
    return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(date);
  },
  formatMonthYear(cursor: MonthCursor, _locale: Locale, monthNames: string[]) {
    return `${monthNames[cursor.month - 1]} ${cursor.year}`;
  },
};
