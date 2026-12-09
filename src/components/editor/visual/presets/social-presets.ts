import type { SocialBlock } from "../types";

export interface SocialPreset {
  id: string;
  name: string;
  defaults: Partial<SocialBlock>;
}

export const SOCIAL_PRESETS: SocialPreset[] = [
  {
    id: "circle-color",
    name: "Circles (Color)",
    defaults: { iconStyle: "circle", iconSize: 32, iconColor: "#B8401F" },
  },
  {
    id: "circle-mono",
    name: "Circles (Mono)",
    defaults: { iconStyle: "circle", iconSize: 32, iconColor: "#6B7280" },
  },
  {
    id: "square",
    name: "Squares",
    defaults: { iconStyle: "square", iconSize: 32, iconColor: "#1A1A1A" },
  },
  {
    id: "plain-text",
    name: "Text Only",
    defaults: { iconStyle: "plain", iconSize: 14, iconColor: "#6B7280" },
  },
  {
    id: "icon-label",
    name: "Icon + Label",
    defaults: { iconStyle: "plain", iconSize: 18, iconColor: "#4B4B4B", spacing: 16 },
  },
];

export const SOCIAL_PLATFORMS = [
  "twitter",
  "linkedin",
  "instagram",
  "facebook",
  "github",
  "youtube",
  "tiktok",
  "dribbble",
  "website",
] as const;
