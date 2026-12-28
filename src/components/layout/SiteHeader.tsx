"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";

export function SiteHeader() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img src="/logo.svg" alt="" className="h-9 w-9 shrink-0 rounded-2xl sm:h-10 sm:w-10" />
          <span className="min-w-0">
            <span className="font-display block truncate text-base font-semibold sm:text-lg">{t("brand.name")}</span>
            <span className="hidden text-xs text-muted sm:block">
              {t("brand.tagline")}
            </span>
          </span>
        </Link>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
