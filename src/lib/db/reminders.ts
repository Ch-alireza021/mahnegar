import { and, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { reminders } from "@/lib/db/schema";
import type { Reminder, ReminderType } from "@/types/domain";

function toReminder(row: typeof reminders.$inferSelect): Reminder {
  return {
    id: row.id,
    userId: row.userId,
    type: row.type,
    time: row.time,
    enabled: row.enabled,
  };
}

export async function listReminders(userId: string) {
  const db = await getDb();
  const rows = await db.select().from(reminders).where(eq(reminders.userId, userId));
  return rows.map(toReminder);
}

export async function upsertReminder(
  userId: string,
  input: { type: ReminderType; time: string; enabled: boolean },
) {
  const db = await getDb();
  const [existing] = await db
    .select()
    .from(reminders)
    .where(and(eq(reminders.userId, userId), eq(reminders.type, input.type)));

  if (existing) {
    const [row] = await db
      .update(reminders)
      .set({ time: input.time, enabled: input.enabled })
      .where(eq(reminders.id, existing.id))
      .returning();
    return toReminder(row);
  }

  const [row] = await db.insert(reminders).values({ userId, ...input }).returning();
  return toReminder(row);
}
