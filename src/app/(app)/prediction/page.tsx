"use client";

import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusCard } from "@/components/ui/StatusCard";
import { useDateLabel } from "@/hooks/useDateLabel";
import { useInsights } from "@/hooks/useInsights";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { labelWithEmoji } from "@/lib/theme/sections";

export default function PredictionPage() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const mature = useMaturePalette();
  const { data, loading } = useInsights();

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  const { insights } = data;

  return (
    <div className="space-y-6">
      <PageHeader titleKey="prediction.title" />
      {!insights.nextPeriodStart ? (
        <p className="text-muted">{t("prediction.empty")}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <StatusCard
            label={labelWithEmoji(!mature, "🌸", t("prediction.nextPeriod"))}
            value={formatDate(insights.nextPeriodStart)}
          />
          <StatusCard
            label={labelWithEmoji(!mature, "🌕", t("prediction.ovulation"))}
            value={insights.ovulationDate ? formatDate(insights.ovulationDate) : "-"}
          />
          <StatusCard
            label={labelWithEmoji(!mature, "🌿", t("prediction.fertileWindow"))}
            value={
              insights.fertileStart && insights.fertileEnd
                ? `${formatDate(insights.fertileStart)} – ${formatDate(insights.fertileEnd)}`
                : "-"
            }
          />
          <StatusCard
            label={t("prediction.cycleLength")}
            value={`${insights.averageCycleLength} ${t("common.days")}`}
          />
          <StatusCard
            label={t("prediction.periodLength")}
            value={`${insights.averagePeriodLength} ${t("common.days")}`}
          />
          <StatusCard
            label={insights.source === "history" ? t("prediction.basedOnHistory") : t("prediction.basedOnProfile")}
            value={t(`phase.${insights.phase}`)}
          />
        </div>
      )}
      <p className="text-sm text-muted">{t("prediction.disclaimer")}</p>
    </div>
  );
}
