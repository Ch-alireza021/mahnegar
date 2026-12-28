import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { todayIso } from "@/lib/calendar/iso";
import { listLogs } from "@/lib/db/logs";
import { findUserById } from "@/lib/db/users";
import { buildInsights, flowSeries, moodCounts, symptomCounts } from "@/lib/cycle/insights";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const [user, logs] = await Promise.all([
    findUserById(session.user.id),
    listLogs(session.user.id),
  ]);

  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const insights = buildInsights(logs, todayIso(), user.cycleLength, user.periodLength);
  return NextResponse.json({
    user,
    logs,
    insights,
    stats: {
      symptoms: symptomCounts(logs),
      moods: moodCounts(logs),
      flow: flowSeries(logs),
    },
  });
}
