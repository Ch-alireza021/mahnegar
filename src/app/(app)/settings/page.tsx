"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChoiceCard } from "@/components/ui/ChoiceCard";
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
      <section className="soft-card max-w-lg space-y-5 rounded-[2rem] p-6">
        <div>
          <p className="mb-2 text-sm font-semibold">{t("settings.language")}</p>
          <div className="grid grid-cols-2 gap-3">
            <ChoiceCard
              icon="🇮🇷"
              label={t("language.fa")}
              selected={locale === "fa"}
              onClick={() => void setLocale("fa" as Locale)}
            />
            <ChoiceCard
              icon="🇬🇧"
              label={t("language.en")}
              selected={locale === "en"}
              onClick={() => void setLocale("en" as Locale)}
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">{t("settings.calendar")}</p>
          <div className="grid grid-cols-2 gap-3">
            <ChoiceCard
              icon="🌙"
              label={t("settings.jalali")}
              selected={calendar === "jalali"}
              onClick={() => void setCalendar("jalali" as CalendarSystem, true)}
            />
            <ChoiceCard
              icon="📅"
              label={t("settings.gregorian")}
              selected={calendar === "gregorian"}
              onClick={() => void setCalendar("gregorian" as CalendarSystem, true)}
            />
          </div>
          <span className="mt-2 block text-sm text-muted">{t("settings.calendarHint")}</span>
        </div>
        {message ? <p className="text-sm text-fertile">{message}</p> : null}
        <button
          type="button"
          className="btn-primary"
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
