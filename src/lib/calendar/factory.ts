import { gregorianFormatter } from "@/lib/calendar/gregorian-formatter";
import { jalaliFormatter } from "@/lib/calendar/jalali-formatter";
import type { CalendarFormatter } from "@/lib/calendar/types";
import type { CalendarSystem } from "@/types/domain";

export function getCalendarFormatter(system: CalendarSystem): CalendarFormatter {
  return system === "jalali" ? jalaliFormatter : gregorianFormatter;
}
