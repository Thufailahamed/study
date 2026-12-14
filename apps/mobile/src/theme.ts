import { Platform } from "react-native";

export const colors = {
  bg: "#F4F1FC",
  bgDeep: "#E9E2FB",
  surface: "#FFFFFF",
  surfaceTint: "#EFEAFD",
  lavender: "#E4DBFB",
  lavenderSoft: "#F1ECFE",
  primary: "#7C5CFA",
  primaryDeep: "#6A47F0",
  primarySoft: "#B9A6FF",
  navy: "#1B0D45",
  navySoft: "#2A1B5E",
  ink: "#15112B",
  inkSoft: "#4C4766",
  muted: "#8C87A6",
  hairline: "#ECE8F6",
  coral: "#F37D7D",
  coralSoft: "#FDE7E7",
  mint: "#34C38F",
  mintSoft: "#E1F7EE",
  amber: "#F5B942",
  amberSoft: "#FDF2DB",
  sky: "#5FB8F5",
  skySoft: "#E2F2FD",
  danger: "#E5484D",
};

/** Accent pairs for subjects so every subject card keeps its own colour. */
export const subjectAccent: Record<string, { tint: string; soft: string; grad: [string, string] }> = {
  biology: { tint: "#2FB37A", soft: "#E3F6EC", grad: ["#D9F5E7", "#F3FBF7"] },
  chemistry: { tint: "#F08A4B", soft: "#FDEBDD", grad: ["#FDE3D0", "#FFF6EF"] },
  physics: { tint: "#5B8DEF", soft: "#E2EBFD", grad: ["#DCE6FD", "#F3F6FF"] },
  "combined-mathematics": { tint: "#8F5CF6", soft: "#EDE4FE", grad: ["#E6DAFE", "#F7F2FF"] },
  "information-&-communication-technology": { tint: "#14A3B8", soft: "#DDF4F7", grad: ["#D3F1F5", "#F1FBFC"] },
  ict: { tint: "#14A3B8", soft: "#DDF4F7", grad: ["#D3F1F5", "#F1FBFC"] },
};
export const accentFor = (key: string) => {
  const slug = key.toLowerCase().replace(/\s+/g, "-");
  if (subjectAccent[slug]) return subjectAccent[slug];
  const palette = Object.values(subjectAccent);
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return palette[hash % palette.length];
};

export const fonts = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semibold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  extrabold: "PlusJakartaSans_800ExtraBold",
};

export const radius = { sm: 12, md: 18, lg: 24, xl: 30, pill: 999 };

export const shadow = Platform.select({
  ios: { shadowColor: "#5B3FD1", shadowOpacity: 0.08, shadowRadius: 18, shadowOffset: { width: 0, height: 8 } },
  default: { elevation: 3, shadowColor: "#5B3FD1" },
})!;

export const shadowStrong = Platform.select({
  ios: { shadowColor: "#6A47F0", shadowOpacity: 0.35, shadowRadius: 18, shadowOffset: { width: 0, height: 10 } },
  default: { elevation: 10, shadowColor: "#6A47F0" },
})!;

export const mediumLabel: Record<string, string> = { en: "English", si: "සිංහල", ta: "தமிழ்" };
