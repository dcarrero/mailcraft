import type { HeaderBlock } from "../types";

export interface HeaderPreset {
  id: string;
  name: string;
  description: string;
  defaults: Partial<HeaderBlock>;
}

export const HEADER_PRESETS: HeaderPreset[] = [
  {
    id: "logo-centered",
    name: "Logo Centered",
    description: "Centered logo with optional title",
    defaults: {
      alignment: "center",
      title: "Company Name",
    },
  },
  {
    id: "logo-nav",
    name: "Logo + Navigation",
    description: "Left logo with right-aligned navigation links",
    defaults: {
      alignment: "left",
      title: "Company",
      navLinks: [
        { label: "Products", url: "#" },
        { label: "Blog", url: "#" },
        { label: "Support", url: "#" },
      ],
    },
  },
  {
    id: "banner",
    name: "Banner",
    description: "Full-width colored banner with logo and title",
    defaults: {
      alignment: "center",
      title: "Company Name",
      subtitle: "Your tagline here",
      backgroundColor: "#E85D3A",
    },
  },
  {
    id: "minimal-text",
    name: "Minimal Text",
    description: "Simple text-only company name",
    defaults: {
      alignment: "left",
      title: "COMPANY",
    },
  },
  {
    id: "logo-cta",
    name: "Logo + CTA",
    description: "Left logo with right-aligned call-to-action",
    defaults: {
      alignment: "left",
      title: "Company",
      navLinks: [{ label: "View in browser", url: "#" }],
    },
  },
  {
    id: "two-row",
    name: "Two Row",
    description: "Logo on top, navigation below",
    defaults: {
      alignment: "center",
      title: "Company Name",
      subtitle: "Newsletter · Issue #42",
      navLinks: [
        { label: "Home", url: "#" },
        { label: "Articles", url: "#" },
        { label: "Archive", url: "#" },
      ],
    },
  },
];
