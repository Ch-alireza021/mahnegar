"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/components/providers/ToastProvider";
import { PageHeader } from "@/components/ui/PageHeader";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { getResponseErrorKey } from "@/lib/http/responseError";
import type { Reminder, ReminderType } from "@/types/domain";

const DEFAULTS: Record<ReminderType, string> = {
  period_start: "09:00",
  daily_log: "21:00",
};

export default function RemindersPage() {
  const { t } = useTranslation();
  const showToast = useToast();
  const mature = useMaturePalette();
  const [items, setItems] = useState<Reminder[]>([]);

  useEffect(() => {
    void fetch("/api/reminders")
      .then((response) => response.json())
      .then((payload: { reminders: Reminder[] }) => setItems(payload.reminders));
  }, []);

  function update(type: ReminderType, patch: Partial<Reminder>) {
    setItems((current) =>
      current.map((item) => (item.type === type ? { ...item, ...patch } : item)),
    );
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await fetch("/api/reminders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            type: item.type,
            time: item.time || DEFAULTS[item.type],
            enabled: item.enabled,
          })),
        }),
      });
      if (!response.ok) {
        showToast({ variant: "error", message: t(await getResponseErrorKey(response)) });
        return;
      }
    } catch {
      showToast({ variant: "error", message: t("errors.network") });
      return;
    }
    showToast({ variant: "success", message: t("reminders.saved") });
  }

  async function requestPermission() {
    if (typeof Notification === "undefined") {
      showToast({ variant: "info", message: t("reminders.permissionUnsupported") });
      return;
    }
    try {
      const result = await Notification.requestPermission();
      const granted = result === "granted";
      showToast({
        variant: granted ? "success" : "info",
        message: t(granted ? "reminders.permissionGranted" : "reminders.permissionDenied"),
      });
    } catch {
      showToast({ variant: "error", message: t("errors.generic") });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader titleKey="reminders.title" />
      <form onSubmit={(event) => void onSubmit(event)} className="soft-card max-w-lg space-y-4 rounded-[2rem] p-6">
        {items.map((item) => (
          <div key={item.type} className="rounded-2xl border border-line p-4">
            <p className="flex items-center gap-2 font-medium">
              {mature ? null : (
                <span className="text-2xl" aria-hidden="true">
                  {item.type === "period_start" ? "🌸" : "📝"}
                </span>
              )}
              {item.type === "period_start" ? t("reminders.periodStart") : t("reminders.dailyLog")}
            </p>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={item.enabled}
                onChange={(event) => update(item.type, { enabled: event.target.checked })}
              />
              {t("reminders.enabled")}
            </label>
            <label className="mt-3 block text-sm">
              {t("reminders.time")}
              <input
                type="time"
                value={item.time}
                onChange={(event) => update(item.type, { time: event.target.value })}
                className="mt-1 h-12 w-full rounded-2xl border border-line bg-background px-4"
              />
            </label>
          </div>
        ))}
        <button type="button" onClick={() => void requestPermission()} className="h-12 rounded-full border border-line px-6">
          {t("reminders.permission")}
        </button>
        <button type="submit" className="btn-primary">
          {t("reminders.save")}
        </button>
      </form>
    </div>
  );
}
