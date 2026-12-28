import type { CalendarSystem, Locale } from "@/types/domain";

export type CalendarDayCell = {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
};

export type MonthCursor = {
  year: number;
  month: number;
};

export interface CalendarFormatter {
  system: CalendarSystem;
  weekdayIndex(iso: string): number;
  toMonthCursor(iso: string): MonthCursor;
  shiftMonth(cursor: MonthCursor, amount: number): MonthCursor;
  buildMonthGrid(cursor: MonthCursor): CalendarDayCell[];
  formatDay(iso: string, locale: Locale): string;
  formatMonthYear(cursor: MonthCursor, locale: Locale, monthNames: string[]): string;
}
