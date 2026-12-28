import { addDays, compareIso, diffDays } from "@/lib/calendar/iso";
import type { DailyLog, PeriodStatus } from "@/types/domain";

export type CyclePeriod = {
  start: string;
  end: string | null;
  length: number | null;
  cycleLength: number | null;
};

export type CycleInsights = {
  periods: CyclePeriod[];
  averageCycleLength: number;
  averagePeriodLength: number;
  lastPeriodStart: string | null;
  nextPeriodStart: string | null;
  ovulationDate: string | null;
  fertileStart: string | null;
  fertileEnd: string | null;
  cycleDay: number | null;
  phase: "menstrual" | "follicular" | "ovulation" | "luteal" | "unknown";
  source: "history" | "profile";
};

const PERIOD_STATUSES: PeriodStatus[] = ["started", "ongoing", "ended"];

function isPeriodDay(log: DailyLog) {
  return PERIOD_STATUSES.includes(log.periodStatus);
}

export function extractPeriods(logs: DailyLog[]): CyclePeriod[] {
  const sorted = [...logs].sort((a, b) => compareIso(a.date, b.date));
  const periods: CyclePeriod[] = [];
  let current: CyclePeriod | null = null;

  for (const log of sorted) {
    if (log.periodStatus === "started" || (isPeriodDay(log) && !current)) {
      if (current) {
        periods.push(current);
      }
      current = { start: log.date, end: log.periodStatus === "ended" ? log.date : null, length: null, cycleLength: null };
      continue;
    }

    if (!current) {
      continue;
    }

    if (log.periodStatus === "ended") {
      current.end = log.date;
      current.length = diffDays(current.start, log.date) + 1;
      periods.push(current);
      current = null;
      continue;
    }

    if (log.periodStatus === "none" && current) {
      current.end = addDays(log.date, -1);
      current.length = Math.max(1, diffDays(current.start, current.end) + 1);
      periods.push(current);
      current = null;
    }
  }

  if (current) {
    periods.push(current);
  }

  for (let index = 1; index < periods.length; index += 1) {
    periods[index - 1].cycleLength = diffDays(periods[index - 1].start, periods[index].start);
  }

  return periods;
}

function average(values: number[], fallback: number) {
  if (!values.length) {
    return fallback;
  }
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function buildInsights(
  logs: DailyLog[],
  today: string,
  profileCycleLength: number,
  profilePeriodLength: number,
): CycleInsights {
  const periods = extractPeriods(logs);
  const cycleLengths = periods
    .map((period) => period.cycleLength)
    .filter((value): value is number => typeof value === "number" && value >= 21 && value <= 45);
  const periodLengths = periods
    .map((period) => period.length)
    .filter((value): value is number => typeof value === "number" && value >= 2 && value <= 10);

  const averageCycleLength = average(cycleLengths, profileCycleLength);
  const averagePeriodLength = average(periodLengths, profilePeriodLength);
  const lastPeriodStart = periods.at(-1)?.start ?? null;
  const source = cycleLengths.length ? "history" : "profile";

  if (!lastPeriodStart) {
    return {
      periods,
      averageCycleLength,
      averagePeriodLength,
      lastPeriodStart,
      nextPeriodStart: null,
      ovulationDate: null,
      fertileStart: null,
      fertileEnd: null,
      cycleDay: null,
      phase: "unknown",
      source,
    };
  }

  const nextPeriodStart = addDays(lastPeriodStart, averageCycleLength);
  const ovulationDate = addDays(nextPeriodStart, -14);
  const fertileStart = addDays(ovulationDate, -5);
  const fertileEnd = addDays(ovulationDate, 1);
  const cycleDay = diffDays(lastPeriodStart, today) + 1;
  const currentPeriod = periods.at(-1);
  const inPeriod =
    currentPeriod &&
    compareIso(today, currentPeriod.start) >= 0 &&
    (!currentPeriod.end || compareIso(today, currentPeriod.end) <= 0) &&
    cycleDay <= averagePeriodLength + 2;

  let phase: CycleInsights["phase"] = "luteal";
  if (inPeriod) {
    phase = "menstrual";
  } else if (today === ovulationDate) {
    phase = "ovulation";
  } else if (compareIso(today, ovulationDate) < 0) {
    phase = "follicular";
  }

  return {
    periods,
    averageCycleLength,
    averagePeriodLength,
    lastPeriodStart,
    nextPeriodStart,
    ovulationDate,
    fertileStart,
    fertileEnd,
    cycleDay: cycleDay > 0 ? cycleDay : null,
    phase,
    source,
  };
}

export function symptomCounts(logs: DailyLog[]) {
  const counts = new Map<string, number>();
  for (const log of logs) {
    for (const symptom of log.symptoms) {
      counts.set(symptom, (counts.get(symptom) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count);
}

export function moodCounts(logs: DailyLog[]) {
  const counts = new Map<string, number>();
  for (const log of logs) {
    if (!log.mood) continue;
    counts.set(log.mood, (counts.get(log.mood) ?? 0) + 1);
  }
  return [...counts.entries()].map(([key, count]) => ({ key, count }));
}

export function flowSeries(logs: DailyLog[]) {
  const order = ["very_light", "light", "medium", "heavy", "very_heavy"];
  return logs
    .filter((log) => log.flow)
    .sort((a, b) => compareIso(a.date, b.date))
    .map((log) => ({
      date: log.date,
      value: order.indexOf(log.flow ?? "medium") + 1,
      flow: log.flow,
    }));
}
