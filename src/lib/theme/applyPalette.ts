import { PALETTES, type PaletteId } from "@/lib/theme/palettes";

export function applyPalette(paletteId: PaletteId) {
  const palette = PALETTES[paletteId];
  const root = document.documentElement;
  root.dataset.palette = palette.id;
  root.dataset.audience = palette.audience;

  const tokens = palette.tokens;
  root.style.setProperty("--background", tokens.background);
  root.style.setProperty("--foreground", tokens.foreground);
  root.style.setProperty("--surface", tokens.surface);
  root.style.setProperty("--muted", tokens.muted);
  root.style.setProperty("--line", tokens.line);
  root.style.setProperty("--accent", tokens.accent);
  root.style.setProperty("--accent-strong", tokens.accentStrong);
  root.style.setProperty("--accent-soft", tokens.accentSoft);
  root.style.setProperty("--lavender", tokens.lavender);
  root.style.setProperty("--lavender-soft", tokens.lavenderSoft);
  root.style.setProperty("--mint", tokens.mint);
  root.style.setProperty("--mint-soft", tokens.mintSoft);
  root.style.setProperty("--peach", tokens.peach);
  root.style.setProperty("--peach-soft", tokens.peachSoft);
  root.style.setProperty("--period", tokens.period);
  root.style.setProperty("--fertile", tokens.fertile);
  root.style.setProperty("--predicted", tokens.predicted);
}
