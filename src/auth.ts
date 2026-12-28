import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserByEmail } from "@/lib/db/users";
import { verifyPassword } from "@/lib/auth/password";
import { isCalendarSystem, isLocale, isPaletteId } from "@/types/domain";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET ?? "mahnegar-dev-secret-change-me",
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = String(credentials.email ?? "").trim().toLowerCase();
        const password = String(credentials.password ?? "");
        if (!email || !password) {
          return null;
        }

        const user = await findUserByEmail(email);
        if (!user) {
          return null;
        }

        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          locale: user.locale,
          calendar: user.calendar,
          theme: isPaletteId(String(user.theme ?? "blossom")) ? user.theme : "blossom",
        };
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user, trigger, session }) => {
      if (user) {
        token.id = user.id;
        token.locale = user.locale;
        token.calendar = user.calendar;
        token.theme = user.theme;
      }

      if (trigger === "update" && session) {
        if (typeof session.locale === "string" && isLocale(session.locale)) {
          token.locale = session.locale;
        }
        if (typeof session.calendar === "string" && isCalendarSystem(session.calendar)) {
          token.calendar = session.calendar;
        }
        if (typeof session.theme === "string" && isPaletteId(session.theme)) {
          token.theme = session.theme;
        }
        if (typeof session.name === "string") {
          token.name = session.name;
        }
      }

      return token;
    },
    session: async ({ session, token }) => {
      if (session.user) {
        const locale = String(token.locale ?? "fa");
        const calendar = String(token.calendar ?? "jalali");
        const theme = String(token.theme ?? "blossom");
        session.user.id = String(token.id ?? "");
        session.user.locale = isLocale(locale) ? locale : "fa";
        session.user.calendar = isCalendarSystem(calendar) ? calendar : "jalali";
        session.user.theme = isPaletteId(theme) ? theme : "blossom";
      }
      return session;
    },
  },
});
