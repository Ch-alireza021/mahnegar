import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { deleteLog, getLogByDate, listLogs, upsertLog } from "@/lib/db/logs";
import { isIsoDate } from "@/lib/calendar/iso";
import { dailyLogSchema } from "@/lib/validation/log";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const date = new URL(request.url).searchParams.get("date");
  if (date) {
    if (!isIsoDate(date)) {
      return NextResponse.json({ error: "invalidDate" }, { status: 400 });
    }
    const log = await getLogByDate(session.user.id, date);
    return NextResponse.json({ log });
  }

  const logs = await listLogs(session.user.id);
  return NextResponse.json({ logs });
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const parsed = dailyLogSchema.safeParse(await request.json());
  if (!parsed.success || !isIsoDate(parsed.data.date)) {
    return NextResponse.json({ error: "generic" }, { status: 400 });
  }

  if (parsed.data.periodStatus !== "none" && !parsed.data.flow) {
    return NextResponse.json({ error: "flowRequired" }, { status: 400 });
  }

  const log = await upsertLog(session.user.id, parsed.data);
  return NextResponse.json({ log });
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const date = new URL(request.url).searchParams.get("date");
  if (!date || !isIsoDate(date)) {
    return NextResponse.json({ error: "invalidDate" }, { status: 400 });
  }

  await deleteLog(session.user.id, date);
  return NextResponse.json({ ok: true });
}
