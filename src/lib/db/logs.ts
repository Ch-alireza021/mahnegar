import { and, desc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { dailyLogs } from "@/lib/db/schema";
import type { DailyLog, FlowLevel, Mood, PeriodStatus, Symptom } from "@/types/domain";

function toLog(row: typeof dailyLogs.$inferSelect): DailyLog {
  return {
    id: row.id,
    userId: row.userId,
    date: String(row.date).slice(0, 10),
    periodStatus: row.periodStatus,
    flow: row.flow ?? null,
    symptoms: row.symptoms ?? [],
    mood: row.mood ?? null,
    notes: row.notes ?? null,
  };
}

export async function listLogs(userId: string) {
  const db = await getDb();
  const rows = await db
    .select()
    .from(dailyLogs)
    .where(eq(dailyLogs.userId, userId))
    .orderBy(desc(dailyLogs.date));
  return rows.map(toLog);
}

export async function getLogByDate(userId: string, date: string) {
  const db = await getDb();
  const [row] = await db
    .select()
    .from(dailyLogs)
    .where(and(eq(dailyLogs.userId, userId), eq(dailyLogs.date, date)));
  return row ? toLog(row) : null;
}

export async function upsertLog(
  userId: string,
  input: {
    date: string;
    periodStatus: PeriodStatus;
    flow: FlowLevel | null;
    symptoms: Symptom[];
    mood: Mood | null;
    notes: string | null;
  },
) {
  const db = await getDb();
  const existing = await getLogByDate(userId, input.date);

  if (existing) {
    const [row] = await db
      .update(dailyLogs)
      .set({
        periodStatus: input.periodStatus,
        flow: input.flow,
        symptoms: input.symptoms,
        mood: input.mood,
        notes: input.notes,
        updatedAt: new Date(),
      })
      .where(eq(dailyLogs.id, existing.id))
      .returning();
    return toLog(row);
  }

  const [row] = await db
    .insert(dailyLogs)
    .values({
      userId,
      date: input.date,
      periodStatus: input.periodStatus,
      flow: input.flow,
      symptoms: input.symptoms,
      mood: input.mood,
      notes: input.notes,
    })
    .returning();
  return toLog(row);
}

export async function deleteLog(userId: string, date: string) {
  const db = await getDb();
  await db
    .delete(dailyLogs)
    .where(and(eq(dailyLogs.userId, userId), eq(dailyLogs.date, date)));
}
