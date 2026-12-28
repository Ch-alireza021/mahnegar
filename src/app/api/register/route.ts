import { NextResponse } from "next/server";
import { createUser, findUserByEmail } from "@/lib/db/users";
import { registerSchema } from "@/lib/validation/auth";
import { defaultCalendarForLocale } from "@/types/domain";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "generic" }, { status: 400 });
  }

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) {
    return NextResponse.json({ error: "emailTaken" }, { status: 409 });
  }

  const user = await createUser({
    ...parsed.data,
    calendar: parsed.data.calendar ?? defaultCalendarForLocale(parsed.data.locale),
  });

  return NextResponse.json({ user }, { status: 201 });
}
