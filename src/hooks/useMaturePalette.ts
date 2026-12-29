"use client";

import { useThemeController } from "@/components/providers/ThemeProvider";
import { PALETTES } from "@/lib/theme/palettes";

export function useMaturePalette() {
  const { palette } = useThemeController();
  return PALETTES[palette].audience === "mature";
}
