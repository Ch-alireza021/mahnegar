import { getCalendarFormatter } from "@/lib/calendar/factory";
import { parseIsoDate } from "@/lib/calendar/iso";
import { gregorianToJalali } from "@/lib/calendar/jalali";
import type { CalendarSystem, Locale } from "@/types/domain";

export function formatIsoDate(
  iso: string,
  locale: Locale,
  calendar: CalendarSystem,
  monthNames: { jalali: string[]; gregorian: string[] },
) {
  if (calendar === "gregorian") {
    return getCalendarFormatter("gregorian").formatDay(iso, locale);
  }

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
  return `${day} ${monthNames.jalali[jalali.month - 1]} ${year}`;
}
