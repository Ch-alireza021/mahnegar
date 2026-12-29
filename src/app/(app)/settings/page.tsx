"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChoiceCard } from "@/components/ui/ChoiceCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCalendarController } from "@/components/providers/CalendarProvider";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import { useThemeController } from "@/components/providers/ThemeProvider";
import { useMaturePalette } from "@/hooks/useMaturePalette";
import { PALETTES, palettesForAudience, type PaletteId } from "@/lib/theme/palettes";
import type { CalendarSystem, Locale } from "@/types/domain";

export default function SettingsPage() {
  const { t } = useTranslation();
  const { locale, setLocale } = useLocaleController();
  const { calendar, setCalendar } = useCalendarController();
  const { palette, setPalette } = useThemeController();
  const mature = useMaturePalette();
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader titleKey="settings.title" />
      <section className="soft-card max-w-2xl space-y-5 rounded-[2rem] p-6">
        <div>
          <p className="mb-2 text-sm font-semibold">{t("settings.language")}</p>
          <div className="grid grid-cols-2 gap-3">
            <ChoiceCard
              icon={mature ? undefined : "🇮🇷"}
              label={t("language.fa")}
              selected={locale === "fa"}
              onClick={() => void setLocale("fa" as Locale)}
            />
            <ChoiceCard
              icon={mature ? undefined : "🇬🇧"}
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
              icon={mature ? undefined : "🌙"}
              label={t("settings.jalali")}
              selected={calendar === "jalali"}
              onClick={() => void setCalendar("jalali" as CalendarSystem, true)}
            />
            <ChoiceCard
              icon={mature ? undefined : "📅"}
              label={t("settings.gregorian")}
              selected={calendar === "gregorian"}
              onClick={() => void setCalendar("gregorian" as CalendarSystem, true)}
            />
          </div>
          <span className="mt-2 block text-sm text-muted">{t("settings.calendarHint")}</span>
        </div>
        <div>
          <p className="mb-1 text-sm font-semibold">{t("settings.theme")}</p>
          <p className="mb-3 text-sm text-muted">{t("settings.themeHint")}</p>
          <p className="mb-2 text-sm font-semibold">{t("settings.themeYoung")}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {palettesForAudience("young").map((id) => (
              <ChoiceCard
                key={id}
                icon={PALETTES[id].emoji}
                label={t(`palettes.${id}`)}
                selected={palette === id}
                onClick={() => void setPalette(id as PaletteId)}
              />
            ))}
          </div>
          <p className="mb-2 mt-4 text-sm font-semibold">{t("settings.themeMature")}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {palettesForAudience("mature").map((id) => (
              <ChoiceCard
                key={id}
                label={t(`palettes.${id}`)}
                selected={palette === id}
                onClick={() => void setPalette(id as PaletteId)}
              />
            ))}
          </div>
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
