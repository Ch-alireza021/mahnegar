"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCalendarController } from "@/components/providers/CalendarProvider";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { getCalendarFormatter } from "@/lib/calendar/factory";
import { todayIso } from "@/lib/calendar/iso";
import type { CycleInsights } from "@/lib/cycle/insights";
import type { DailyLog } from "@/types/domain";

const legendKeys = ["legendPeriod", "legendPredicted", "legendFertile", "legendOvulation", "legendLogged"] as const;
type LegendKey = (typeof legendKeys)[number];

type Props = {
  logs: DailyLog[];
  insights: CycleInsights;
  selected: string;
  onSelect: (iso: string) => void;
};

export function MonthCalendar({ logs, insights, selected, onSelect }: Props) {
  const { t } = useTranslation();
  const { locale } = useLocaleController();
  const { calendar } = useCalendarController();
  const formatter = getCalendarFormatter(calendar);
  const [highlight, setHighlight] = useState<LegendKey | null>(null);
  const [cursor, setCursor] = useState(() => formatter.toMonthCursor(todayIso()));

  useEffect(() => {
    setCursor(formatter.toMonthCursor(selected || todayIso()));
  }, [calendar, formatter, selected]);
  const weekdays = t("weekdays.short", { returnObjects: true }) as string[];
  const monthNames = t(`months.${calendar}`, { returnObjects: true }) as string[];
  const logMap = useMemo(() => new Map(logs.map((log) => [log.date, log])), [logs]);
  const cells = formatter.buildMonthGrid(cursor);

  function inRange(iso: string, start: string | null, end: string | null) {
    return Boolean(start && end && iso >= start && iso <= end);
  }

  return (
    <section className="soft-card rounded-[2rem] p-4 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 text-sm"
          onClick={() => setCursor((current) => formatter.shiftMonth(current, -1))}
        >
          {t("calendar.prevMonth")}
        </button>
        <h2 className="text-lg font-semibold">
          {formatter.formatMonthYear(cursor, locale, monthNames)}
        </h2>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 text-sm"
          onClick={() => setCursor((current) => formatter.shiftMonth(current, 1))}
        >
          {t("calendar.nextMonth")}
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {weekdays.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          const log = logMap.get(cell.iso);
          const isPeriod = log && log.periodStatus !== "none";
          const isPredicted = inRange(cell.iso, insights.nextPeriodStart, insights.nextPeriodStart
            ? addPeriodEnd(insights.nextPeriodStart, insights.averagePeriodLength)
            : null);
          const isFertile = inRange(cell.iso, insights.fertileStart, insights.fertileEnd);
          const isOvulation = cell.iso === insights.ovulationDate;
          const matches = {
            legendPeriod: isPeriod,
            legendPredicted: isPredicted,
            legendFertile: isFertile,
            legendOvulation: isOvulation,
            legendLogged: Boolean(log),
          };
          return (
            <button
              key={cell.iso}
              type="button"
              onClick={() => onSelect(cell.iso)}
              className={`min-h-14 rounded-2xl border px-1 py-2 text-sm ${
                selected === cell.iso ? "border-accent" : "border-transparent"
              } ${cell.inCurrentMonth ? "bg-background" : "opacity-40"} ${
                isPeriod ? "bg-period/20" : isPredicted ? "bg-predicted/20" : isFertile ? "bg-fertile/15" : ""
              } ${highlight && (matches[highlight] ? "ring-2 ring-inset ring-accent" : "opacity-40")}`}
            >
              <span className="block font-medium">
                {locale === "fa" ? cell.day.toLocaleString("fa-IR") : cell.day}
              </span>
              {isOvulation ? <span className="text-[10px] text-fertile">●</span> : null}
              {log ? <span className="mt-1 block h-1.5 w-1.5 rounded-full bg-accent mx-auto" /> : null}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
        {legendKeys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={highlight === key}
            className="rounded-full border border-line px-3 py-2 hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent/15"
            onClick={() => setHighlight((current) => current === key ? null : key)}
          >
            {t(`calendar.${key}`)}
          </button>
        ))}
      </div>
    </section>
  );
}

function addPeriodEnd(start: string, length: number) {
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + Math.max(length - 1, 0));
  return date.toISOString().slice(0, 10);
}
