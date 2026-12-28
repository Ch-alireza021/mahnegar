import {
  boolean,
  date,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import type { CalendarSystem, FlowLevel, Locale, Mood, PaletteId, PeriodStatus, ReminderType, Symptom } from "@/types/domain";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  locale: text("locale").$type<Locale>().notNull().default("fa"),
  calendar: text("calendar").$type<CalendarSystem>().notNull().default("jalali"),
  theme: text("theme").$type<PaletteId>().notNull().default("blossom"),
  cycleLength: integer("cycle_length").notNull().default(28),
  periodLength: integer("period_length").notNull().default(5),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const dailyLogs = pgTable(
  "daily_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    date: date("date").notNull(),
    periodStatus: text("period_status").$type<PeriodStatus>().notNull(),
    flow: text("flow").$type<FlowLevel>(),
    symptoms: jsonb("symptoms").$type<Symptom[]>().notNull().default([]),
    mood: text("mood").$type<Mood>(),
    notes: text("notes"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [unique("daily_logs_user_date").on(table.userId, table.date)],
);

export const reminders = pgTable(
  "reminders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<ReminderType>().notNull(),
    time: text("time").notNull().default("09:00"),
    enabled: boolean("enabled").notNull().default(true),
  },
  (table) => [unique("reminders_user_type").on(table.userId, table.type)],
);

export type UserRow = typeof users.$inferSelect;
export type DailyLogRow = typeof dailyLogs.$inferSelect;
export type ReminderRow = typeof reminders.$inferSelect;
