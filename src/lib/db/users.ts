import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { reminders, users } from "@/lib/db/schema";
import { hashPassword } from "@/lib/auth/password";
import { isPaletteId, type CalendarSystem, type Locale, type PaletteId, type UserProfile } from "@/types/domain";

function toProfile(row: typeof users.$inferSelect): UserProfile {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    locale: row.locale,
    calendar: row.calendar,
    theme: isPaletteId(row.theme) ? row.theme : "blossom",
    cycleLength: row.cycleLength,
    periodLength: row.periodLength,
  };
}

export async function findUserByEmail(email: string) {
  const db = await getDb();
  const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
  return user ?? null;
}

export async function findUserById(id: string) {
  const db = await getDb();
  const [user] = await db.select().from(users).where(eq(users.id, id));
  return user ? toProfile(user) : null;
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  locale: Locale;
  calendar: CalendarSystem;
}) {
  const db = await getDb();
  const passwordHash = await hashPassword(input.password);
  const [user] = await db
    .insert(users)
    .values({
      name: input.name.trim(),
      email: input.email.toLowerCase(),
      passwordHash,
      locale: input.locale,
      calendar: input.calendar,
    })
    .returning();

  await db.insert(reminders).values([
    { userId: user.id, type: "period_start", time: "09:00", enabled: true },
    { userId: user.id, type: "daily_log", time: "21:00", enabled: true },
  ]);

  return toProfile(user);
}

export async function updateUserProfile(
  id: string,
  input: Partial<Pick<UserProfile, "name" | "locale" | "calendar" | "theme" | "cycleLength" | "periodLength">>,
) {
  const db = await getDb();
  const [user] = await db.update(users).set(input).where(eq(users.id, id)).returning();
  return user ? toProfile(user) : null;
}
