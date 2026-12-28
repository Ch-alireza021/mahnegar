"use client";

import { useTranslation } from "react-i18next";
import { useLocaleController } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/types/domain";

const OPTIONS: Locale[] = ["fa", "en"];

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { locale, setLocale } = useLocaleController();

  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-surface/90 p-1 shadow-[var(--shadow-soft)]"
      role="group"
      aria-label={t("language.label")}
    >
      {OPTIONS.map((option, index) => {
        const active = locale === option;
        return (
          <span key={option} className="inline-flex items-center">
            {index > 0 ? <span className="px-1 text-muted">|</span> : null}
            <button
              type="button"
              onClick={() => void setLocale(option)}
              className={`rounded-full px-2 py-1 text-sm font-semibold transition sm:px-3 ${
                active
                  ? "bg-accent text-white"
                  : "text-muted hover:text-foreground"
              }`}
              aria-pressed={active}
              aria-label={
                option === "fa" ? t("language.switchToFa") : t("language.switchToEn")
              }
            >
              {t(`language.${option}`)}
            </button>
          </span>
        );
      })}
    </div>
  );
}
