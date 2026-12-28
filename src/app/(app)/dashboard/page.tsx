"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusCard } from "@/components/ui/StatusCard";
import { useDateLabel } from "@/hooks/useDateLabel";
import { useInsights } from "@/hooks/useInsights";
import { todayIso } from "@/lib/calendar/iso";
import { diffDays } from "@/lib/calendar/iso";

export default function DashboardPage() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const { data, loading } = useInsights();
  const today = todayIso();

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
      <PageHeader titleKey="dashboard.title" />
      <p className="text-muted">{t("dashboard.welcome", { name: data.user.name })}</p>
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
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/log" className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-white">
          {t("dashboard.openLog")}
        </Link>
        <Link href="/calendar" className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6">
          {t("dashboard.openCalendar")}
        </Link>
      </div>
      <p className="text-sm text-muted">{t("dashboard.disclaimer")}</p>
    </div>
  );
}
