export const SECTION_THEMES = {
  dashboard: {
    emoji: "✨",
    wash: "from-[#ffe0ea] via-[#fff4ea] to-[#f3e7ff]",
    chip: "bg-[#ffd6e4]",
    accent: "#e56b8c",
  },
  calendar: {
    emoji: "💜",
    wash: "from-[#eadcff] via-[#f7f0ff] to-[#ffe8f2]",
    chip: "bg-[#e4d4ff]",
    accent: "#8b6ad6",
  },
  log: {
    emoji: "💗",
    wash: "from-[#ffd9e6] via-[#fff1f5] to-[#e5f7f1]",
    chip: "bg-[#ffd0df]",
    accent: "#e0678c",
  },
  history: {
    emoji: "📖",
    wash: "from-[#f3e4ff] via-[#fff6fb] to-[#ffe9d8]",
    chip: "bg-[#edd9ff]",
    accent: "#b06ad4",
  },
  stats: {
    emoji: "🌈",
    wash: "from-[#d9f4ea] via-[#f4fff9] to-[#ffe8f1]",
    chip: "bg-[#c9eedf]",
    accent: "#3fa98a",
  },
  prediction: {
    emoji: "🔮",
    wash: "from-[#ffe4c9] via-[#fff7ee] to-[#f0e4ff]",
    chip: "bg-[#ffdcb8]",
    accent: "#e0914a",
  },
  reminders: {
    emoji: "🔔",
    wash: "from-[#ffe0c8] via-[#fff5ee] to-[#ffdce8]",
    chip: "bg-[#ffd3b5]",
    accent: "#ef7d5a",
  },
  profile: {
    emoji: "🌸",
    wash: "from-[#ffdce8] via-[#fff6fa] to-[#e8f6ff]",
    chip: "bg-[#ffd0e0]",
    accent: "#e06a96",
  },
  settings: {
    emoji: "🎀",
    wash: "from-[#e4dcff] via-[#f7f4ff] to-[#ffe8f3]",
    chip: "bg-[#ddd4ff]",
    accent: "#7d6ad4",
  },
} as const;

export type SectionKey = keyof typeof SECTION_THEMES;

export function sectionFromPath(pathname: string): SectionKey {
  const key = pathname.replace("/", "") as SectionKey;
  return key in SECTION_THEMES ? key : "dashboard";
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
