"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { DailyLogForm } from "@/components/logs/DailyLogForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { useDateLabel } from "@/hooks/useDateLabel";
import { todayIso } from "@/lib/calendar/iso";

function LogPageInner() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const params = useSearchParams();
  const [date, setDate] = useState(params.get("date") || todayIso());

  return (
    <div className="space-y-6">
      <PageHeader titleKey="log.title" />
      <label className="block max-w-xs">
        <span className="mb-1 block text-sm">{t("log.date")}</span>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="h-12 w-full rounded-2xl border border-line bg-surface px-4"
        />
      </label>
      <p className="text-sm text-muted">{formatDate(date)}</p>
      <DailyLogForm date={date} />
    </div>
  );
}

export default function LogPage() {
  return (
    <Suspense>
      <LogPageInner />
    </Suspense>
  );
}
