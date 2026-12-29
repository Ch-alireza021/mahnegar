"use client";

import { useTranslation } from "react-i18next";
import { useThemeController } from "@/components/providers/ThemeProvider";
import { PALETTES } from "@/lib/theme/palettes";
import { getSectionTheme, type SectionKey } from "@/lib/theme/sections";

export function SectionBanner({ section }: { section: SectionKey }) {
  const { t } = useTranslation();
  const { palette } = useThemeController();
  const theme = getSectionTheme(palette, section);
  const mature = PALETTES[palette].audience === "mature";

  return (
    <div className="rounded-[2rem] p-5 shadow-[var(--shadow-soft)]" style={{ background: theme.wash }}>
      <div className="flex items-start gap-3">
        {mature ? null : (
          <span
            className="inline-flex h-14 w-14 items-center justify-center rounded-full text-3xl"
            style={{ background: theme.chip }}
          >
            {theme.emoji}
          </span>
        )}
        <div>
          <h1 className="font-display text-3xl font-bold">{t(`${section}.title`)}</h1>
          <p className="mt-1 text-sm leading-6 text-muted">
            {t(mature ? `themeMature.${section}` : `theme.${section}`)}
          </p>
        </div>
      </div>
    </div>
  );
}
