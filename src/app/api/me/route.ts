import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { findUserById, updateUserProfile } from "@/lib/db/users";
import { isCalendarSystem, isLocale, isPaletteId } from "@/types/domain";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const user = await findUserById(session.user.id);
  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const patch: {
    name?: string;
    locale?: "fa" | "en";
    calendar?: "jalali" | "gregorian";
    theme?: import("@/types/domain").PaletteId;
    cycleLength?: number;
    periodLength?: number;
  } = {};

  if (typeof body.name === "string" && body.name.trim()) {
    patch.name = body.name.trim();
  }
  if (typeof body.locale === "string" && isLocale(body.locale)) {
    patch.locale = body.locale;
  }
  if (typeof body.calendar === "string" && isCalendarSystem(body.calendar)) {
    patch.calendar = body.calendar;
  }
  if (typeof body.theme === "string" && isPaletteId(body.theme)) {
    patch.theme = body.theme;
  }
  if (typeof body.cycleLength === "number") {
    patch.cycleLength = Math.min(45, Math.max(21, Math.round(body.cycleLength)));
  }
  if (typeof body.periodLength === "number") {
    patch.periodLength = Math.min(10, Math.max(2, Math.round(body.periodLength)));
  }

  const user = await updateUserProfile(session.user.id, patch);
  return NextResponse.json({ user });
}
