"use client";

import { FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import type { Reminder, ReminderType } from "@/types/domain";

const DEFAULTS: Record<ReminderType, string> = {
  period_start: "09:00",
  daily_log: "21:00",
};

export default function RemindersPage() {
  const { t } = useTranslation();
  const mature = useMaturePalette();
  const [items, setItems] = useState<Reminder[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [permission, setPermission] = useState<string>("");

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
    await fetch("/api/reminders", {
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
    setMessage(t("reminders.saved"));
  }

  async function requestPermission() {
    const result = await Notification.requestPermission();
    setPermission(
      result === "granted" ? t("reminders.permissionGranted") : t("reminders.permissionDenied"),
    );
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
        {permission ? <p className="text-sm text-muted">{permission}</p> : null}
        {message ? <p className="text-sm text-fertile">{message}</p> : null}
        <button type="submit" className="btn-primary">
          {t("reminders.save")}
        </button>
      </form>
    </div>
  );
}
