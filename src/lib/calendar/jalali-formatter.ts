import { parseIsoDate, toIsoDate } from "@/lib/calendar/iso";
import {
  gregorianToJalali,
  jalaliMonthLength,
  jalaliToGregorian,
} from "@/lib/calendar/jalali";
import type { CalendarDayCell, CalendarFormatter, MonthCursor } from "@/lib/calendar/types";
import type { Locale } from "@/types/domain";

function isoFromJalali(year: number, month: number, day: number) {
  const gregorian = jalaliToGregorian(year, month, day);
  return toIsoDate(new Date(Date.UTC(gregorian.year, gregorian.month - 1, gregorian.day)));
}

export const jalaliFormatter: CalendarFormatter = {
  system: "jalali",
  weekdayIndex(iso) {
    return (parseIsoDate(iso).getUTCDay() + 1) % 7;
  },
  toMonthCursor(iso) {
    const date = parseIsoDate(iso);
    const jalali = gregorianToJalali(
      date.getUTCFullYear(),
      date.getUTCMonth() + 1,
      date.getUTCDate(),
    );
    return { year: jalali.year, month: jalali.month };
  },
  shiftMonth(cursor, amount) {
    const monthIndex = cursor.year * 12 + (cursor.month - 1) + amount;
    return {
      year: Math.floor(monthIndex / 12),
      month: (monthIndex % 12) + 1,
    };
  },
  buildMonthGrid(cursor) {
    const firstIso = isoFromJalali(cursor.year, cursor.month, 1);
    const startOffset = this.weekdayIndex(firstIso);
    const daysInMonth = jalaliMonthLength(cursor.year, cursor.month);
    const cells: CalendarDayCell[] = [];

    for (let index = 0; index < 42; index += 1) {
      const dayNumber = index - startOffset + 1;
      let iso: string;
      let day: number;
      let inCurrentMonth = true;

      if (dayNumber < 1) {
        const prev = this.shiftMonth(cursor, -1);
        day = jalaliMonthLength(prev.year, prev.month) + dayNumber;
        iso = isoFromJalali(prev.year, prev.month, day);
        inCurrentMonth = false;
      } else if (dayNumber > daysInMonth) {
        const next = this.shiftMonth(cursor, 1);
        day = dayNumber - daysInMonth;
        iso = isoFromJalali(next.year, next.month, day);
        inCurrentMonth = false;
      } else {
        day = dayNumber;
        iso = isoFromJalali(cursor.year, cursor.month, day);
      }

      cells.push({ iso, day, inCurrentMonth });
    }

    return cells;
  },
  formatDay(iso, locale) {
    const cursor = this.toMonthCursor(iso);
    const date = parseIsoDate(iso);
    const jalali = gregorianToJalali(
      date.getUTCFullYear(),
      date.getUTCMonth() + 1,
      date.getUTCDate(),
    );
    const day = locale === "fa" ? jalali.day.toLocaleString("fa-IR") : String(jalali.day);
    const year =
      locale === "fa"
        ? jalali.year.toLocaleString("fa-IR", { useGrouping: false })
        : String(jalali.year);
    return `${day} ${cursor.month} ${year}`;
  },
  formatMonthYear(cursor, locale, monthNames) {
    const year =
      locale === "fa"
        ? cursor.year.toLocaleString("fa-IR", { useGrouping: false })
        : String(cursor.year);
    return `${monthNames[cursor.month - 1]} ${year}`;
  },
};
