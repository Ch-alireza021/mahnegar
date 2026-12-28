import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { listReminders, upsertReminder } from "@/lib/db/reminders";
import { REMINDER_TYPES } from "@/types/domain";

const reminderSchema = z.object({
  items: z.array(
    z.object({
      type: z.enum(REMINDER_TYPES),
      time: z.string().regex(/^\d{2}:\d{2}$/),
      enabled: z.boolean(),
    }),
  ),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ reminders: await listReminders(session.user.id) });
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const parsed = reminderSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "generic" }, { status: 400 });
  }

  const reminders = [];
  for (const item of parsed.data.items) {
    reminders.push(await upsertReminder(session.user.id, item));
  }
  return NextResponse.json({ reminders });
}
