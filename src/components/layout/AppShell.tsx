"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useThemeController } from "@/components/providers/ThemeProvider";
import { ReminderWatcher } from "@/components/reminders/ReminderWatcher";
import { PALETTES } from "@/lib/theme/palettes";
import {
  MATURE_NAV_EMOJI,
  NAV_EMOJI,
  getSectionTheme,
  sectionFromPath,
} from "@/lib/theme/sections";

const NAV_ITEMS = [
  { href: "/dashboard", key: "dashboard" },
  { href: "/calendar", key: "calendar" },
  { href: "/log", key: "log" },
  { href: "/history", key: "history" },
  { href: "/stats", key: "stats" },
  { href: "/prediction", key: "prediction" },
  { href: "/reminders", key: "reminders" },
  { href: "/profile", key: "profile" },
  { href: "/settings", key: "settings" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { palette } = useThemeController();
  const section = sectionFromPath(pathname);
  const theme = getSectionTheme(palette, section);
  const mature = PALETTES[palette].audience === "mature";
  const navEmoji = mature ? MATURE_NAV_EMOJI : NAV_EMOJI;

  return (
    <div
      data-section={section}
      className="flex min-h-full flex-1 flex-col"
      style={{
        background: theme.wash,
        ["--accent" as string]: theme.accent,
        ["--accent-strong" as string]: theme.accentStrong,
        ["--accent-soft" as string]: theme.accentSoft,
      }}
    >
      <header className="sticky top-0 z-30 border-b border-line/60 bg-surface/75 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
            <img src="/logo.svg" alt="" className="h-10 w-10 shrink-0 rounded-2xl" />
            <span className="min-w-0">
              <span className="font-display block truncate font-semibold">{t("brand.name")}</span>
              <span className="hidden truncate text-xs text-muted md:block">{t("brand.tagline")}</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => void signOut({ callbackUrl: "/" })}
              className="hidden rounded-full border border-line px-3 py-1 text-sm md:inline-flex"
            >
              {t("nav.logout")}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6">
        <aside className="hidden w-60 shrink-0 md:block">
          <nav className="soft-card sticky top-24 space-y-1 rounded-[1.8rem] p-3">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-sm ${
                    active ? "bg-accent-soft font-medium text-accent-strong" : "text-muted"
                  }`}
                >
                  <span aria-hidden="true">{navEmoji[item.key]}</span>
                  {t(`nav.${item.key}`)}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 pb-36 md:pb-6">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 overflow-x-auto border-t border-line/70 bg-surface/95 px-2 py-2 md:hidden">
        <div className="flex min-w-max gap-1 text-center text-[11px]">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center rounded-2xl px-3 py-2 ${
                  active ? "bg-accent-soft text-accent-strong" : "text-muted"
                }`}
              >
                <span className="text-base" aria-hidden="true">
                  {navEmoji[item.key]}
                </span>
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </div>
      </nav>
      <ReminderWatcher />
    </div>
  );
}
