import { type DefaultSession } from "next-auth";
import type { CalendarSystem, Locale, PaletteId } from "@/types/domain";

declare module "next-auth" {
  interface User {
    locale?: Locale;
    calendar?: CalendarSystem;
    theme?: PaletteId;
  }

  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      locale: Locale;
      calendar: CalendarSystem;
      theme: PaletteId;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    locale?: Locale;
    calendar?: CalendarSystem;
    theme?: PaletteId;
  }
}
