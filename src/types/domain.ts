export const LOCALES = ["fa", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const CALENDARS = ["jalali", "gregorian"] as const;
export type CalendarSystem = (typeof CALENDARS)[number];

import type { PaletteId } from "@/lib/theme/palettes";

export {
  PALETTE_IDS,
  DEFAULT_PALETTE,
  isPaletteId,
  type PaletteId,
} from "@/lib/theme/palettes";

export const PERIOD_STATUSES = [
  "started",
  "ongoing",
  "ended",
  "none",
] as const;
export type PeriodStatus = (typeof PERIOD_STATUSES)[number];

export const FLOW_LEVELS = [
  "none",
  "very_light",
  "light",
  "medium",
  "heavy",
  "very_heavy",
] as const;
export type FlowLevel = (typeof FLOW_LEVELS)[number];

export const SYMPTOMS = [
  "abdominal_pain",
  "back_pain",
  "headache",
  "bloating",
  "nausea",
  "fatigue",
  "breast_tenderness",
  "mood_changes",
] as const;
export type Symptom = (typeof SYMPTOMS)[number];

export const MOODS = [
  "happy",
  "calm",
  "normal",
  "sad",
  "anxious",
  "irritable",
] as const;
export type Mood = (typeof MOODS)[number];

export const REMINDER_TYPES = ["period_start", "daily_log"] as const;
export type ReminderType = (typeof REMINDER_TYPES)[number];

export type DailyLog = {
  id: string;
  userId: string;
  date: string;
  periodStatus: PeriodStatus;
  flow: FlowLevel | null;
  symptoms: Symptom[];
  mood: Mood | null;
  notes: string | null;
};

export type Reminder = {
  id: string;
  userId: string;
  type: ReminderType;
  time: string;
  enabled: boolean;
};

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  locale: Locale;
  calendar: CalendarSystem;
  theme: PaletteId;
  cycleLength: number;
  periodLength: number;
};

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function isCalendarSystem(value: string): value is CalendarSystem {
  return CALENDARS.includes(value as CalendarSystem);
}

export function defaultCalendarForLocale(locale: Locale): CalendarSystem {
  return locale === "fa" ? "jalali" : "gregorian";
}
