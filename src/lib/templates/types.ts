export interface GalleryTemplateMetadata {
  name: string;
  slug: string;
  description: string;
  category: "welcome" | "newsletter" | "transactional" | "marketing" | "notification" | "minimal";
  tags: string[];
}

export interface GalleryTemplate {
  metadata: GalleryTemplateMetadata;
  component: React.ComponentType;
}

import { msg } from "@/lib/i18n/translate";

export const CATEGORIES = [
  { value: "all", label: msg("All") },
  { value: "welcome", label: msg("Welcome") },
  { value: "newsletter", label: msg("Newsletter") },
  { value: "transactional", label: msg("Transactional") },
  { value: "marketing", label: msg("Marketing") },
  { value: "notification", label: msg("Notification") },
  { value: "minimal", label: msg("Minimal") },
] as const;

/** English label of a category value (translate it with t()) */
export function categoryLabel(value: string): string {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export const CATEGORY_COLORS: Record<string, { bg: string; text: string; gradient: string }> = {
  welcome: { bg: "#FEF2EE", text: "#B8401F", gradient: "#FEF2EE" },
  newsletter: { bg: "#EFF6FF", text: "#2563EB", gradient: "#EFF6FF" },
  transactional: { bg: "#F0FDF4", text: "#16A34A", gradient: "#F0FDF4" },
  marketing: { bg: "#FEFCE8", text: "#A16207", gradient: "#FEFCE8" },
  notification: { bg: "#FEF2F2", text: "#DC2626", gradient: "#FEF2F2" },
  minimal: { bg: "#F0F0EE", text: "#6B7280", gradient: "#F0F0EE" },
};
