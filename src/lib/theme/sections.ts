import { PALETTES, SECTION_KEYS, type PaletteId, type SectionKey } from "@/lib/theme/palettes";

export type { SectionKey };

export function sectionFromPath(pathname: string): SectionKey {
  const key = pathname.replace("/", "") as SectionKey;
  return SECTION_KEYS.includes(key) ? key : "dashboard";
}

export function getSectionTheme(palette: PaletteId, section: SectionKey) {
  return PALETTES[palette].sections[section];
}

export const PERIOD_EMOJI = {
  started: "🌸",
  ongoing: "🌷",
  ended: "🌼",
  none: "☁️",
} as const;

export const FLOW_EMOJI = {
  very_light: "💧",
  light: "💦",
  medium: "🌊",
  heavy: "💗",
  very_heavy: "❤️",
} as const;

export const SYMPTOM_EMOJI = {
  abdominal_pain: "♨️",
  back_pain: "🧸",
  headache: "🤕",
  bloating: "🎈",
  nausea: "🤢",
  fatigue: "😴",
  breast_tenderness: "🩷",
  mood_changes: "🎭",
} as const;

export const MOOD_EMOJI = {
  happy: "😊",
  calm: "😌",
  normal: "🙂",
  sad: "😢",
  anxious: "😟",
  irritable: "😤",
} as const;

export const NAV_EMOJI = {
  dashboard: "✨",
  calendar: "💜",
  log: "💗",
  history: "📖",
  stats: "🌈",
  prediction: "🔮",
  reminders: "🔔",
  profile: "🌸",
  settings: "🎀",
} as const;

export const MATURE_NAV_EMOJI = {
  dashboard: "🌿",
  calendar: "🗓️",
  log: "📝",
  history: "📖",
  stats: "📊",
  prediction: "🌙",
  reminders: "🔔",
  profile: "🍃",
  settings: "⚙️",
} as const;
