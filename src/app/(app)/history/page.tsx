"use client";

import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";
import { useDateLabel } from "@/hooks/useDateLabel";
import { useInsights } from "@/hooks/useInsights";
import { useMaturePalette } from "@/hooks/useMaturePalette";

export default function HistoryPage() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const mature = useMaturePalette();
  const { data, loading } = useInsights();

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  return (
    <div className="space-y-6">
      <PageHeader titleKey="history.title" />
      {!data.insights.periods.length ? (
        <p className="text-muted">{t("history.empty")}</p>
      ) : (
        <div className="space-y-3">
          {data.insights.periods
            .slice()
            .reverse()
            .map((period, index) => (
              <article key={period.start} className="soft-card rounded-3xl p-5">
                <h2 className="flex items-center gap-2 font-semibold">
                  {mature ? null : <span aria-hidden="true">🌸</span>}
                  {t("history.cycle", { index: data.insights.periods.length - index })}
                </h2>
                <dl className="mt-3 grid gap-2 text-sm md:grid-cols-2">
                  <div>
                    <dt className="text-muted">{t("history.start")}</dt>
                    <dd>{formatDate(period.start)}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{t("history.end")}</dt>
                    <dd>{period.end ? formatDate(period.end) : t("history.ongoing")}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{t("history.length")}</dt>
                    <dd>{period.length ? t("history.days", { count: period.length }) : t("history.ongoing")}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{t("history.cycleLength")}</dt>
                    <dd>
                      {period.cycleLength
                        ? t("history.days", { count: period.cycleLength })
                        : t("history.ongoing")}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
        </div>
      )}
    </div>
  );
}
