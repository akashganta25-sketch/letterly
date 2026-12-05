export interface NewsletterTheme {
  id: string;
  name: string;
  description: string;
  headingFont: "sans" | "serif";
  light: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentFg: string;
    border: string;
  };
  dark: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentFg: string;
    border: string;
  };
}

export const NEWSLETTER_THEMES: NewsletterTheme[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean monochrome minimalism with crisp typography.",
    headingFont: "sans",
    light: {
      bg: "#ffffff",
      surface: "#fafafa",
      text: "#0a0a0a",
      muted: "#737373",
      accent: "#171717",
      accentFg: "#fafafa",
      border: "#e5e5e5",
    },
    dark: {
      bg: "#0a0a0a",
      surface: "#171717",
      text: "#fafafa",
      muted: "#a1a1a1",
      accent: "#e5e5e5",
      accentFg: "#171717",
      border: "#262626",
    },
  },
  {
    id: "broadsheet",
    name: "Broadsheet",
    description: "Warm editorial paper with Newsreader serif headings.",
    headingFont: "serif",
    light: {
      bg: "#fbf9f5",
      surface: "#f4f0e8",
      text: "#1c1917",
      muted: "#78716c",
      accent: "#9a3412",
      accentFg: "#ffffff",
      border: "#e7e2d8",
    },
    dark: {
      bg: "#161412",
      surface: "#211e1b",
      text: "#f5f1ea",
      muted: "#a8a29e",
      accent: "#ea580c",
      accentFg: "#ffffff",
      border: "#2e2a26",
    },
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Deep slate and cobalt accents built for tech & AI.",
    headingFont: "sans",
    light: {
      bg: "#f8fafc",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#64748b",
      accent: "#2563eb",
      accentFg: "#ffffff",
      border: "#e2e8f0",
    },
    dark: {
      bg: "#0b1120",
      surface: "#111827",
      text: "#f1f5f9",
      muted: "#94a3b8",
      accent: "#60a5fa",
      accentFg: "#0f172a",
      border: "#1e293b",
    },
  },
  {
    id: "garden",
    name: "Garden",
    description: "Botanical sage paper and forest green highlights.",
    headingFont: "serif",
    light: {
      bg: "#eef1e8",
      surface: "#f6f8f2",
      text: "#1f2a22",
      muted: "#5b6b5f",
      accent: "#2f6a4a",
      accentFg: "#ffffff",
      border: "#d8dfd0",
    },
    dark: {
      bg: "#101914",
      surface: "#17241d",
      text: "#e1eae3",
      muted: "#8ea695",
      accent: "#6cc290",
      accentFg: "#0b1610",
      border: "#223429",
    },
  },
  {
    id: "sunset",
    name: "Sunset",
    description: "Warm coral energy with inviting peach paper tones.",
    headingFont: "sans",
    light: {
      bg: "#fff3ec",
      surface: "#ffffff",
      text: "#2b1a1e",
      muted: "#7c5a60",
      accent: "#ff5a36",
      accentFg: "#ffffff",
      border: "#f6dccf",
    },
    dark: {
      bg: "#1b1115",
      surface: "#26181d",
      text: "#f7e6e1",
      muted: "#b99a9f",
      accent: "#ff7a57",
      accentFg: "#1b1115",
      border: "#38232a",
    },
  },
  {
    id: "studio",
    name: "Studio",
    description: "High-contrast indigo accents for product & design studios.",
    headingFont: "sans",
    light: {
      bg: "#f5f4fb",
      surface: "#ffffff",
      text: "#18152b",
      muted: "#6b6687",
      accent: "#4f46e5",
      accentFg: "#ffffff",
      border: "#e4e1f2",
    },
    dark: {
      bg: "#110f1f",
      surface: "#1a172e",
      text: "#efedfa",
      muted: "#9d97bd",
      accent: "#818cf8",
      accentFg: "#110f1f",
      border: "#2a2547",
    },
  },
  {
    id: "ink",
    name: "Ink",
    description: "Editorial black-on-cream with crisp hairline rules.",
    headingFont: "serif",
    light: {
      bg: "#f7f5f0",
      surface: "#ffffff",
      text: "#111111",
      muted: "#66635d",
      accent: "#111111",
      accentFg: "#f7f5f0",
      border: "#ddd9ce",
    },
    dark: {
      bg: "#121210",
      surface: "#1b1b18",
      text: "#f2efe8",
      muted: "#9a968c",
      accent: "#f2efe8",
      accentFg: "#121210",
      border: "#2b2b26",
    },
  },
  {
    id: "paper",
    name: "Paper",
    description: "Soft lavender-gray canvas with emerald call-to-action.",
    headingFont: "sans",
    light: {
      bg: "#f4f5f7",
      surface: "#ffffff",
      text: "#111827",
      muted: "#6b7280",
      accent: "#059669",
      accentFg: "#ffffff",
      border: "#e5e7eb",
    },
    dark: {
      bg: "#0e1116",
      surface: "#161b22",
      text: "#f0f6fc",
      muted: "#8b949e",
      accent: "#34d399",
      accentFg: "#0e1116",
      border: "#21262d",
    },
  },
];

export function getThemeById(id: string): NewsletterTheme {
  return NEWSLETTER_THEMES.find((t) => t.id === id) ?? NEWSLETTER_THEMES[0];
}
