"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/providers/ToastProvider";
import { todayIso } from "@/lib/calendar/iso";
import type { CycleInsights } from "@/lib/cycle/insights";
import type { DailyLog, Reminder } from "@/types/domain";

export function ReminderWatcher() {
  const { t } = useTranslation();
  const showToast = useToast();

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
      if (cancelled) return;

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
      const title = t("reminders.inAppTitle");
      showToast({ variant: "info", title, message: text });
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        new Notification(title, { body: text });
      }
    }

    void check();
    const timer = window.setInterval(() => void check(), 60_000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [showToast, t]);

  return null;
}
