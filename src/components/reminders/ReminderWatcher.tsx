"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { todayIso } from "@/lib/calendar/iso";
import type { CycleInsights } from "@/lib/cycle/insights";
import type { DailyLog, Reminder } from "@/types/domain";

export function ReminderWatcher() {
  const { t } = useTranslation();
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const [insightsRes, remindersRes] = await Promise.all([
        fetch("/api/insights"),
        fetch("/api/reminders"),
      ]);
      if (!insightsRes.ok || !remindersRes.ok || cancelled) {
        return;
      }

      const insightsPayload = (await insightsRes.json()) as {
        logs: DailyLog[];
        insights: CycleInsights;
      };
      const remindersPayload = (await remindersRes.json()) as { reminders: Reminder[] };
      const now = new Date();
      const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const today = todayIso();
      const due: string[] = [];

      for (const reminder of remindersPayload.reminders) {
        if (!reminder.enabled || reminder.time !== current) {
          continue;
        }
        if (reminder.type === "daily_log") {
          const logged = insightsPayload.logs.some((log) => log.date === today);
          if (!logged) due.push(t("reminders.dueLog"));
        }
        if (reminder.type === "period_start" && insightsPayload.insights.nextPeriodStart) {
          const next = insightsPayload.insights.nextPeriodStart;
          if (next <= today || next === today) {
            due.push(t("reminders.duePeriod"));
          }
        }
      }

      if (!due.length) {
        return;
      }

      const text = due.join(" ");
      setMessage(text);
      if (Notification.permission === "granted") {
        new Notification(t("reminders.inAppTitle"), { body: text });
      }
    }

    void check();
    const timer = window.setInterval(() => void check(), 60_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [t]);

  if (!message) {
    return null;
  }

  return (
    <div className="fixed inset-x-4 bottom-20 z-40 rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)] md:bottom-6 md:start-auto md:end-6 md:w-80">
      <p className="font-medium">{t("reminders.inAppTitle")}</p>
      <p className="mt-1 text-sm text-muted">{message}</p>
      <button type="button" className="mt-3 text-sm text-accent" onClick={() => setMessage(null)}>
        {t("common.cancel")}
      </button>
    </div>
  );
}
