"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MonthCalendar } from "@/components/calendar/MonthCalendar";
import { PageHeader } from "@/components/ui/PageHeader";
import { useDateLabel } from "@/hooks/useDateLabel";
import { useInsights } from "@/hooks/useInsights";
import { todayIso } from "@/lib/calendar/iso";

export default function CalendarPage() {
  const { t } = useTranslation();
  const formatDate = useDateLabel();
  const { data, loading } = useInsights();
  const [selected, setSelected] = useState(todayIso());

  if (loading || !data) {
    return <p>{t("common.loading")}</p>;
  }

  return (
    <div className="space-y-6">
      <PageHeader titleKey="calendar.title" />
      <MonthCalendar
        logs={data.logs}
        insights={data.insights}
        selected={selected}
        onSelect={setSelected}
      />
      <div className="rounded-3xl border border-line bg-surface p-5">
        <p className="text-sm text-muted">{t("calendar.selectedDay")}</p>
        <p className="mt-1 text-lg font-semibold">{formatDate(selected)}</p>
        <Link href={`/log?date=${selected}`} className="mt-4 inline-flex text-accent">
          {t("calendar.openLog")}
        </Link>
      </div>
    </div>
  );
}
