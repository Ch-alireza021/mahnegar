"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { SoftIcon } from "@/components/ui/SoftIcon";
import { StatusCard } from "@/components/ui/StatusCard";
import { useThemeController } from "@/components/providers/ThemeProvider";
import { PALETTES } from "@/lib/theme/palettes";
import { MATURE_NAV_EMOJI, NAV_EMOJI } from "@/lib/theme/sections";
import { useDateLabel } from "@/hooks/useDateLabel";
import { useInsights } from "@/hooks/useInsights";
import { diffDays, todayIso } from "@/lib/calendar/iso";

export default function DashboardPage() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const { data, loading } = useInsights();
  const { palette } = useThemeController();
  const today = todayIso();
  const icons = PALETTES[palette].audience === "mature" ? MATURE_NAV_EMOJI : NAV_EMOJI;
  const tiles = [
    { href: "/calendar", key: "calendar", tone: "lavender" as const, icon: icons.calendar },
    { href: "/log", key: "log", tone: "pink" as const, icon: icons.log },
    { href: "/reminders", key: "reminders", tone: "peach" as const, icon: icons.reminders },
    { href: "/stats", key: "stats", tone: "mint" as const, icon: icons.stats },
    { href: "/history", key: "history", tone: "lavender" as const, icon: icons.history },
    { href: "/prediction", key: "prediction", tone: "peach" as const, icon: icons.prediction },
  ];

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  const todayLog = data.logs.find((log) => log.date === today);
  const daysLeft =
    data.insights.nextPeriodStart && data.insights.nextPeriodStart >= today
      ? diffDays(today, data.insights.nextPeriodStart)
      : null;

  return (
    <div className="space-y-6">
      <SectionBanner section="dashboard" />
      <div className="soft-card rounded-[2rem] p-6">
        <p className="font-display text-3xl font-semibold">
          {t("brand.name")} <span className="text-accent">♡</span>
        </p>
        <p className="mt-1 text-sm text-muted">{t("brand.tagline")}</p>
        <h1 className="mt-5 text-2xl font-semibold">{t("dashboard.hello")}</h1>
        <p className="mt-1 text-muted">{t("dashboard.welcome", { name: data.user.name })}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {tiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className="soft-card flex flex-col items-center rounded-[1.6rem] px-3 py-5 text-center"
          >
            <SoftIcon tone={tile.tone}>{tile.icon}</SoftIcon>
            <span className="mt-3 text-sm font-medium">{t(`nav.${tile.key}`)}</span>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StatusCard label={t("dashboard.today")} value={formatDate(today)} />
        <StatusCard
          label={t("dashboard.phase")}
          value={
            data.insights.cycleDay
              ? `${t(`phase.${data.insights.phase}`)} · ${t("dashboard.cycleDay", { day: data.insights.cycleDay })}`
              : t("dashboard.noCycle")
          }
        />
        <StatusCard
          label={t("dashboard.nextPeriod")}
          value={
            data.insights.nextPeriodStart
              ? `${formatDate(data.insights.nextPeriodStart)}${daysLeft !== null ? ` · ${t("dashboard.daysLeft", { count: daysLeft })}` : ""}`
              : t("dashboard.noCycle")
          }
        />
        <StatusCard
          label={t("dashboard.todayLog")}
          value={todayLog ? t("dashboard.logged") : t("dashboard.notLogged")}
        />
      </div>

      <div className="soft-card rounded-[1.8rem] p-5">
        <p className="font-semibold">{t("dashboard.tipTitle")}</p>
        <p className="mt-2 leading-7 text-muted">{t("dashboard.tipBody")}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/log" className="btn-primary">
          {t("dashboard.openLog")}
        </Link>
        <Link href="/calendar" className="btn-ghost">
          {t("dashboard.openCalendar")}
        </Link>
      </div>
      <p className="text-sm text-muted">{t("dashboard.disclaimer")}</p>
    </div>
  );
}
