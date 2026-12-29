"use client";

import { useTranslation } from "react-i18next";
import { StatsCharts } from "@/components/charts/StatsCharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusCard } from "@/components/ui/StatusCard";
import { useInsights } from "@/hooks/useInsights";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { labelWithEmoji } from "@/lib/theme/sections";

export default function StatsPage() {
  const { t } = useTranslation();
  const mature = useMaturePalette();
  const { data, loading } = useInsights();

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  return (
    <div className="space-y-6">
      <PageHeader titleKey="stats.title" />
      {!data.logs.length ? (
        <p className="text-muted">{t("stats.empty")}</p>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <StatusCard
              label={labelWithEmoji(!mature, "🌈", t("stats.avgCycle"))}
              value={`${data.insights.averageCycleLength} ${t("common.days")}`}
            />
            <StatusCard
              label={labelWithEmoji(!mature, "🌸", t("stats.avgPeriod"))}
              value={`${data.insights.averagePeriodLength} ${t("common.days")}`}
            />
            <StatusCard
              label={labelWithEmoji(!mature, "📝", t("stats.loggedDays"))}
              value={String(data.logs.length)}
            />
          </div>
          <StatsCharts
            symptoms={data.stats.symptoms}
            moods={data.stats.moods}
            flow={data.stats.flow}
          />
        </>
      )}
    </div>
  );
}
