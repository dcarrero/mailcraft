import type { FooterBlock } from "../types";

export interface FooterPreset {
  id: string;
  name: string;
  description: string;
  defaults: Partial<FooterBlock>;
}

export const FOOTER_PRESETS: FooterPreset[] = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Company name + unsubscribe link",
    defaults: {
      companyName: "Company, Inc.",
      copyright: "All rights reserved.",
      unsubscribeUrl: "#",
    },
  },
  {
    id: "links-row",
    name: "Links Row",
    description: "Horizontal links + copyright",
    defaults: {
      companyName: "Company, Inc.",
      links: [
        { label: "Website", url: "#" },
        { label: "Privacy", url: "#" },
        { label: "Terms", url: "#" },
      ],
      copyright: "© 2026 Company, Inc.",
      unsubscribeUrl: "#",
    },
  },
  {
    id: "social-links",
    name: "Social + Links",
    description: "Social icons, links, and legal text",
    defaults: {
      companyName: "Company, Inc.",
      socialLinks: [
        { platform: "twitter", url: "#" },
        { platform: "linkedin", url: "#" },
        { platform: "instagram", url: "#" },
      ],
      links: [
        { label: "Privacy Policy", url: "#" },
        { label: "Terms of Service", url: "#" },
      ],
      copyright: "© 2026 Company, Inc. All rights reserved.",
      unsubscribeUrl: "#",
    },
  },
  {
    id: "full-contact",
    name: "Full Contact",
    description: "Address, phone, social, unsubscribe",
    defaults: {
      companyName: "Company, Inc.",
      address: "123 Main St, Suite 100, San Francisco, CA 94102",
      socialLinks: [
        { platform: "twitter", url: "#" },
        { platform: "linkedin", url: "#" },
      ],
      copyright: "© 2026 Company, Inc.",
      unsubscribeUrl: "#",
    },
  },
  {
    id: "two-column",
    name: "Two Column",
    description: "Left info, right links",
    defaults: {
      companyName: "Company, Inc.",
      address: "San Francisco, CA",
      links: [
        { label: "Help Center", url: "#" },
        { label: "Contact Us", url: "#" },
        { label: "Privacy", url: "#" },
      ],
      copyright: "© 2026 Company, Inc.",
      unsubscribeUrl: "#",
    },
  },
  {
    id: "newsletter",
    name: "Newsletter",
    description: "Forward CTA + unsubscribe + legal",
    defaults: {
      companyName: "Company Newsletter",
      text: "Enjoyed this? Forward it to a friend.",
      links: [
        { label: "Forward this email", url: "#" },
        { label: "Update preferences", url: "#" },
      ],
      copyright: "You received this because you subscribed to our newsletter.",
      unsubscribeUrl: "#",
    },
  },
];
