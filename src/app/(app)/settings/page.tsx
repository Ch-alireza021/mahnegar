"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCalendarController } from "@/components/providers/CalendarProvider";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import type { CalendarSystem, Locale } from "@/types/domain";

export default function SettingsPage() {
  const { t } = useTranslation();
  const { locale, setLocale } = useLocaleController();
  const { calendar, setCalendar } = useCalendarController();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader titleKey="settings.title" />
      <section className="max-w-lg space-y-5 rounded-[2rem] border border-line bg-surface p-6">
        <label className="block">
          <span className="mb-1 block text-sm">{t("settings.language")}</span>
          <select
            value={locale}
            onChange={(event) => void setLocale(event.target.value as Locale)}
            className="h-12 w-full rounded-2xl border border-line bg-background px-4"
          >
            <option value="fa">{t("language.fa")}</option>
            <option value="en">{t("language.en")}</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">{t("settings.calendar")}</span>
          <select
            value={calendar}
            onChange={(event) => void setCalendar(event.target.value as CalendarSystem, true)}
            className="h-12 w-full rounded-2xl border border-line bg-background px-4"
          >
            <option value="jalali">{t("settings.jalali")}</option>
            <option value="gregorian">{t("settings.gregorian")}</option>
          </select>
          <span className="mt-2 block text-sm text-muted">{t("settings.calendarHint")}</span>
        </label>
        {message ? <p className="text-sm text-fertile">{message}</p> : null}
        <button
          type="button"
          className="h-12 rounded-full bg-accent px-6 text-white"
          onClick={() => setMessage(t("settings.saved"))}
        >
          {t("settings.save")}
        </button>
        <button
          type="button"
          className="block text-sm text-accent"
          onClick={() => void signOut({ callbackUrl: "/" })}
        >
          {t("settings.logout")}
        </button>
      </section>
    </div>
  );
}
