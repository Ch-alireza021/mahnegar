export const SECTION_KEYS = [
  "dashboard",
  "calendar",
  "log",
  "history",
  "stats",
  "prediction",
  "reminders",
  "profile",
  "settings",
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const PALETTE_IDS = [
  "blossom",
  "candy",
  "sunshine",
  "garden",
  "linen",
  "ocean",
  "dusk",
] as const;

export type PaletteId = (typeof PALETTE_IDS)[number];
export type PaletteAudience = "young" | "mature";

export type PaletteTokens = {
  background: string;
  foreground: string;
  surface: string;
  muted: string;
  line: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  lavender: string;
  lavenderSoft: string;
  mint: string;
  mintSoft: string;
  peach: string;
  peachSoft: string;
  period: string;
  fertile: string;
  predicted: string;
};

export type SectionLook = {
  emoji: string;
  wash: string;
  chip: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
};

export type PaletteDefinition = {
  id: PaletteId;
  audience: PaletteAudience;
  emoji: string;
  tokens: PaletteTokens;
  sections: Record<SectionKey, SectionLook>;
};

function section(
  emoji: string,
  from: string,
  via: string,
  to: string,
  chip: string,
  accent: string,
  accentStrong: string,
  accentSoft: string,
): SectionLook {
  return {
    emoji,
    wash: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
    chip,
    accent,
    accentStrong,
    accentSoft,
  };
}

export const PALETTES: Record<PaletteId, PaletteDefinition> = {
  blossom: {
    id: "blossom",
    audience: "young",
    emoji: "🌸",
    tokens: {
      background: "#f6eee8",
      foreground: "#4a2744",
      surface: "#fffaf7",
      muted: "#8d6d7c",
      line: "#ead7de",
      accent: "#d97896",
      accentStrong: "#b85b7b",
      accentSoft: "#f8dce6",
      lavender: "#d9c8ef",
      lavenderSoft: "#f1e8fb",
      mint: "#bfe3d6",
      mintSoft: "#e5f5ef",
      peach: "#f6d3c4",
      peachSoft: "#fbe8df",
      period: "#e38aa0",
      fertile: "#6eae9a",
      predicted: "#d4a36a",
    },
    sections: {
      dashboard: section("✨", "#ffe0ea", "#fff4ea", "#f3e7ff", "#ffd6e4", "#e56b8c", "#c45374", "#ffd6e4"),
      calendar: section("💜", "#eadcff", "#f7f0ff", "#ffe8f2", "#e4d4ff", "#8b6ad6", "#6d4fb8", "#e4d4ff"),
      log: section("💗", "#ffd9e6", "#fff1f5", "#e5f7f1", "#ffd0df", "#e0678c", "#c24d72", "#ffd0df"),
      history: section("📖", "#f3e4ff", "#fff6fb", "#ffe9d8", "#edd9ff", "#b06ad4", "#8d4fb3", "#edd9ff"),
      stats: section("🌈", "#d9f4ea", "#f4fff9", "#ffe8f1", "#c9eedf", "#3fa98a", "#2d8a70", "#c9eedf"),
      prediction: section("🔮", "#ffe4c9", "#fff7ee", "#f0e4ff", "#ffdcb8", "#e0914a", "#c47632", "#ffdcb8"),
      reminders: section("🔔", "#ffe0c8", "#fff5ee", "#ffdce8", "#ffd3b5", "#ef7d5a", "#d46342", "#ffd3b5"),
      profile: section("🌸", "#ffdce8", "#fff6fa", "#e8f6ff", "#ffd0e0", "#e06a96", "#c2507c", "#ffd0e0"),
      settings: section("🎀", "#e4dcff", "#f7f4ff", "#ffe8f3", "#ddd4ff", "#7d6ad4", "#6352b8", "#ddd4ff"),
    },
  },
  candy: {
    id: "candy",
    audience: "young",
    emoji: "🍬",
    tokens: {
      background: "#fff0f6",
      foreground: "#5a1848",
      surface: "#fffafd",
      muted: "#9a4d7c",
      line: "#f3c6dc",
      accent: "#ff4f9a",
      accentStrong: "#d92d78",
      accentSoft: "#ffd0e6",
      lavender: "#d7c4ff",
      lavenderSoft: "#f1e9ff",
      mint: "#9aefd4",
      mintSoft: "#e5fff6",
      peach: "#ffd36b",
      peachSoft: "#fff3cc",
      period: "#ff5d8f",
      fertile: "#2fbf9a",
      predicted: "#f0a202",
    },
    sections: {
      dashboard: section("✨", "#ff9ad4", "#fff6b8", "#8ee4ff", "#ff7ac4", "#ff2d8a", "#d4146e", "#ffb8de"),
      calendar: section("💜", "#b8a0ff", "#e8f6ff", "#7ec8ff", "#9ec4ff", "#3d7cff", "#2458d4", "#c8e4ff"),
      log: section("💗", "#ff8ab8", "#fff4c8", "#5dffc8", "#ff6aa8", "#ff2d78", "#d41458", "#ffb8d4"),
      history: section("📖", "#d08cff", "#fff4a8", "#ff8ad0", "#c878ff", "#b03cff", "#8a22d4", "#e8c0ff"),
      stats: section("🌈", "#6dffb0", "#fff6a0", "#ff8ad0", "#4dff9a", "#00c878", "#00945a", "#b8ffd8"),
      prediction: section("🔮", "#ffd24a", "#fff8c4", "#ff9a4a", "#ffc42a", "#f0a202", "#c98400", "#ffe08a"),
      reminders: section("🔔", "#ffb04a", "#ffe8a0", "#ff6aa8", "#ff9a3a", "#ff6a2a", "#d44a14", "#ffd0a0"),
      profile: section("🌸", "#7ad4ff", "#fff4c8", "#ff8ad4", "#5cc8ff", "#1aa8e8", "#0e82b8", "#b8ecff"),
      settings: section("🎀", "#8ab4ff", "#fff6a8", "#ff8ad0", "#6aa0ff", "#3d6cff", "#2448d4", "#c4d8ff"),
    },
  },
  sunshine: {
    id: "sunshine",
    audience: "young",
    emoji: "🌞",
    tokens: {
      background: "#fff6e8",
      foreground: "#5a3218",
      surface: "#fffdf8",
      muted: "#9a6a42",
      line: "#f0d7b4",
      accent: "#f08a3a",
      accentStrong: "#d06a1c",
      accentSoft: "#ffe0c2",
      lavender: "#f3d2a8",
      lavenderSoft: "#fff1dc",
      mint: "#c8e6b0",
      mintSoft: "#eef8e4",
      peach: "#ffd0a0",
      peachSoft: "#ffe8d0",
      period: "#ef7a62",
      fertile: "#6aa35a",
      predicted: "#e0a03a",
    },
    sections: {
      dashboard: section("✨", "#ffe0b8", "#fff7ea", "#ffe8f0", "#ffd2a0", "#f08a3a", "#d06a1c", "#ffe0c2"),
      calendar: section("💜", "#ffe7b0", "#fff8e8", "#ffd8c8", "#ffd98a", "#e09a20", "#b87a10", "#ffe7b0"),
      log: section("💗", "#ffd8c0", "#fff6ee", "#e8f6d8", "#ffc8a4", "#ef7a4a", "#d05a2c", "#ffd8c0"),
      history: section("📖", "#ffe4b0", "#fff8ee", "#ffd8d0", "#ffd090", "#e09040", "#b87028", "#ffe4b0"),
      stats: section("🌈", "#d8f0b8", "#f7ffef", "#ffe8c8", "#c4e89a", "#6aa35a", "#4d8240", "#d8f0b8"),
      prediction: section("🔮", "#ffd27a", "#fff6e0", "#ffe0c0", "#ffc85a", "#e0a03a", "#b87c18", "#ffd27a"),
      reminders: section("🔔", "#ffd0a0", "#fff6ea", "#ffd8c8", "#ffc080", "#ef8a3a", "#d06a1c", "#ffd0a0"),
      profile: section("🌸", "#ffd8c8", "#fff7f0", "#e8f4d8", "#ffc8b0", "#ef7a62", "#d05a42", "#ffd8c8"),
      settings: section("🎀", "#ffe0a8", "#fff8ea", "#ffd8c0", "#ffd080", "#e09a30", "#b87818", "#ffe0a8"),
    },
  },
  garden: {
    id: "garden",
    audience: "mature",
    emoji: "🌿",
    tokens: {
      background: "#eef3ea",
      foreground: "#243028",
      surface: "#fbfdf9",
      muted: "#4f5f54",
      line: "#c9d5c8",
      accent: "#4f7a5c",
      accentStrong: "#355a42",
      accentSoft: "#d7e6d8",
      lavender: "#c5d0c0",
      lavenderSoft: "#e7eee4",
      mint: "#b7d0bc",
      mintSoft: "#e4f0e6",
      peach: "#e2d3c0",
      peachSoft: "#f3ebe1",
      period: "#b86b72",
      fertile: "#4f7a5c",
      predicted: "#a7844a",
    },
    sections: {
      dashboard: section("🌿", "#dce8d8", "#f4f8f1", "#e7efe8", "#cfe0cc", "#4f7a5c", "#355a42", "#d7e6d8"),
      calendar: section("🗓️", "#d5e2d4", "#f3f7f1", "#e4ece6", "#c5d8c4", "#3f6d58", "#2c5140", "#d5e2d4"),
      log: section("📝", "#dce6d4", "#f6f8f2", "#e8efe4", "#cddcc6", "#567a4e", "#3c5a36", "#dce6d4"),
      history: section("📖", "#d8e0d4", "#f5f7f2", "#e6ebe2", "#c8d4c4", "#4d6b58", "#354c3e", "#d8e0d4"),
      stats: section("📊", "#d2e4d6", "#f2f8f3", "#e4eee6", "#bdd8c4", "#3f7a5c", "#2b5840", "#d2e4d6"),
      prediction: section("🌙", "#e4e0d0", "#f7f5ee", "#e6ebe0", "#d6d0bc", "#7a6a42", "#584c2e", "#e4e0d0"),
      reminders: section("🔔", "#e0e4d4", "#f6f7f1", "#e8ece2", "#d0d6c0", "#5d7348", "#425434", "#e0e4d4"),
      profile: section("🍃", "#dce6da", "#f5f8f3", "#e6eee8", "#cddccb", "#4f7a5c", "#355a42", "#dce6da"),
      settings: section("⚙️", "#d8e0d6", "#f4f6f2", "#e4eae4", "#c8d4c6", "#4a6a58", "#334a3c", "#d8e0d6"),
    },
  },
  linen: {
    id: "linen",
    audience: "mature",
    emoji: "🪵",
    tokens: {
      background: "#f3eee6",
      foreground: "#2f2924",
      surface: "#fffdf9",
      muted: "#5f564c",
      line: "#ddd2c4",
      accent: "#8a5a3c",
      accentStrong: "#6a4128",
      accentSoft: "#ead9cc",
      lavender: "#d8cfc4",
      lavenderSoft: "#efe8e0",
      mint: "#cfc6b4",
      mintSoft: "#eee8dc",
      peach: "#e4cbb4",
      peachSoft: "#f4e6d8",
      period: "#a85c58",
      fertile: "#6b7a52",
      predicted: "#a7844a",
    },
    sections: {
      dashboard: section("🪵", "#eadfd0", "#f8f3eb", "#efe6da", "#e0d0bc", "#8a5a3c", "#6a4128", "#ead9cc"),
      calendar: section("🗓️", "#e6dcce", "#f7f2ea", "#eee4d8", "#dcccb8", "#7a5438", "#5a3c26", "#e6dcce"),
      log: section("📝", "#ead8c8", "#f8f3ec", "#efe4d8", "#e0c8b4", "#8a5a3c", "#6a4128", "#ead8c8"),
      history: section("📖", "#e6ddd2", "#f7f3ed", "#eee6dc", "#d8ccbe", "#6f5644", "#4e3c30", "#e6ddd2"),
      stats: section("📊", "#e2d8c8", "#f6f2ea", "#ebe4d8", "#d4c6b2", "#6b7a52", "#4c5838", "#e2d8c8"),
      prediction: section("🌙", "#eadcc8", "#f8f4ec", "#efe6d8", "#e0ccb0", "#a7844a", "#7a6030", "#eadcc8"),
      reminders: section("🔔", "#ead6c4", "#f8f3ec", "#efe4d8", "#e0c4ac", "#8a5a3c", "#6a4128", "#ead6c4"),
      profile: section("🍃", "#eadfd4", "#f8f4ee", "#efe8e0", "#e0d0c2", "#7a5644", "#563c30", "#eadfd4"),
      settings: section("⚙️", "#e6ddd4", "#f7f3ee", "#eee6de", "#d8ccc0", "#6f5644", "#4e3c30", "#e6ddd4"),
    },
  },
  ocean: {
    id: "ocean",
    audience: "mature",
    emoji: "🌊",
    tokens: {
      background: "#e8eef1",
      foreground: "#1f2d33",
      surface: "#fbfdfe",
      muted: "#4d616a",
      line: "#c5d3d8",
      accent: "#2f6f7e",
      accentStrong: "#1f5160",
      accentSoft: "#d3e4e8",
      lavender: "#c5d4dc",
      lavenderSoft: "#e6eef2",
      mint: "#b7d0d0",
      mintSoft: "#e4f0f0",
      peach: "#d8d0c4",
      peachSoft: "#eeeae4",
      period: "#b86b72",
      fertile: "#2f6f7e",
      predicted: "#8a7348",
    },
    sections: {
      dashboard: section("🌊", "#d4e4ea", "#f2f7f8", "#e4eef2", "#c0d8e0", "#2f6f7e", "#1f5160", "#d3e4e8"),
      calendar: section("🗓️", "#d0e0e8", "#f1f6f8", "#e2ecf0", "#bcd4de", "#2a6474", "#1c4a58", "#d0e0e8"),
      log: section("📝", "#d4e6ea", "#f3f8f9", "#e4eef0", "#c0dce0", "#2f6f7e", "#1f5160", "#d4e6ea"),
      history: section("📖", "#d6e2e6", "#f3f7f8", "#e6eef0", "#c4d6dc", "#3a6270", "#274854", "#d6e2e6"),
      stats: section("📊", "#cfe4e4", "#f1f8f8", "#e2eeee", "#b8d8d8", "#2a6a6a", "#1c4c4c", "#cfe4e4"),
      prediction: section("🌙", "#d8e0e4", "#f4f7f8", "#e6ecee", "#c6d4da", "#4a6270", "#334854", "#d8e0e4"),
      reminders: section("🔔", "#d4e2e6", "#f3f7f8", "#e4eef0", "#c0d6dc", "#2f6f7e", "#1f5160", "#d4e2e6"),
      profile: section("🍃", "#d6e4e8", "#f3f8f9", "#e6eef0", "#c2d8de", "#2f6f7e", "#1f5160", "#d6e4e8"),
      settings: section("⚙️", "#d4e0e4", "#f2f6f7", "#e4ecee", "#c0d2d8", "#3a6270", "#274854", "#d4e0e4"),
    },
  },
  dusk: {
    id: "dusk",
    audience: "mature",
    emoji: "🌙",
    tokens: {
      background: "#efeaf0",
      foreground: "#2c2430",
      surface: "#fdfbfe",
      muted: "#5c5162",
      line: "#d8cedc",
      accent: "#6b4c7a",
      accentStrong: "#4e365c",
      accentSoft: "#e4d8ea",
      lavender: "#cfc0d6",
      lavenderSoft: "#eee6f2",
      mint: "#c8c4d0",
      mintSoft: "#eceaf0",
      peach: "#e0d0c4",
      peachSoft: "#f3ebe4",
      period: "#a85c72",
      fertile: "#5c6e78",
      predicted: "#a7844a",
    },
    sections: {
      dashboard: section("🌙", "#e4d8ea", "#f7f3f8", "#eee6f0", "#d8c8e0", "#6b4c7a", "#4e365c", "#e4d8ea"),
      calendar: section("🗓️", "#e0d4e8", "#f6f2f8", "#ece4f0", "#d4c4de", "#5e4470", "#443050", "#e0d4e8"),
      log: section("📝", "#e6d8ea", "#f8f4f8", "#eee6f0", "#dcc8e2", "#6b4c7a", "#4e365c", "#e6d8ea"),
      history: section("📖", "#e2d8e6", "#f6f3f7", "#ece6ee", "#d4c8d8", "#5c4a64", "#403448", "#e2d8e6"),
      stats: section("📊", "#ddd8e4", "#f5f3f7", "#eae6ee", "#ccc6d6", "#5c5870", "#403c52", "#ddd8e4"),
      prediction: section("🌙", "#e6dcc8", "#f7f4ee", "#eee6dc", "#dcccb0", "#8a7040", "#645028", "#e6dcc8"),
      reminders: section("🔔", "#e4d8e0", "#f7f3f6", "#eee6ec", "#d8c8d2", "#6b4c7a", "#4e365c", "#e4d8e0"),
      profile: section("🍃", "#e6dce8", "#f8f4f8", "#eee8f0", "#dccce0", "#6b4c7a", "#4e365c", "#e6dce8"),
      settings: section("⚙️", "#e2d8e6", "#f6f3f7", "#ece6ee", "#d4c8d8", "#5c4a64", "#403448", "#e2d8e6"),
    },
  },
};

export const DEFAULT_PALETTE: PaletteId = "blossom";
export const THEME_STORAGE_KEY = "mahnegar.theme";

export function isPaletteId(value: string): value is PaletteId {
  return PALETTE_IDS.includes(value as PaletteId);
}

export function palettesForAudience(audience: PaletteAudience) {
  return PALETTE_IDS.filter((id) => PALETTES[id].audience === audience);
}
