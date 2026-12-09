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

export const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "welcome", label: "Welcome" },
  { value: "newsletter", label: "Newsletter" },
  { value: "transactional", label: "Transactional" },
  { value: "marketing", label: "Marketing" },
  { value: "notification", label: "Notification" },
  { value: "minimal", label: "Minimal" },
] as const;

export const CATEGORY_COLORS: Record<string, { bg: string; text: string; gradient: string }> = {
  welcome: { bg: "#FEF2EE", text: "#E85D3A", gradient: "#FEF2EE" },
  newsletter: { bg: "#EFF6FF", text: "#2563EB", gradient: "#EFF6FF" },
  transactional: { bg: "#F0FDF4", text: "#16A34A", gradient: "#F0FDF4" },
  marketing: { bg: "#FEFCE8", text: "#CA8A04", gradient: "#FEFCE8" },
  notification: { bg: "#FEF2F2", text: "#DC2626", gradient: "#FEF2F2" },
  minimal: { bg: "#F0F0EE", text: "#6B7280", gradient: "#F0F0EE" },
};
