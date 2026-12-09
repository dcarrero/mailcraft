import { msg } from "@/lib/i18n/translate";

// ─── Shared Styles ─────────────────────────────────

export interface BlockStyles {
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  textAlign?: "left" | "center" | "right";
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: "solid" | "dashed" | "dotted" | "none";
}

interface BaseBlock {
  id: string;
  type: string;
  styles?: BlockStyles;
}

// ─── Content Blocks ────────────────────────────────

export interface TextBlock extends BaseBlock {
  type: "text";
  content: string;
  fontSize?: number;
  color?: string;
  fontWeight?: string;
  fontFamily?: string;
  lineHeight?: number;
  letterSpacing?: number;
  textDecoration?: "none" | "underline" | "line-through";
}

export interface HeadingBlock extends BaseBlock {
  type: "heading";
  content: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  color?: string;
  fontFamily?: string;
}

export interface LinkBlock extends BaseBlock {
  type: "link";
  text: string;
  href: string;
  color?: string;
  fontSize?: number;
  underline?: boolean;
}

export interface ListBlock extends BaseBlock {
  type: "list";
  listType: "ordered" | "unordered";
  items: string[];
  fontSize?: number;
  color?: string;
  lineHeight?: number;
}

export interface MarkdownBlock extends BaseBlock {
  type: "markdown";
  content: string;
}

export interface CodeBlockBlock extends BaseBlock {
  type: "codeblock";
  code: string;
  language?: string;
}

// ─── Media Blocks ──────────────────────────────────

export interface ImageBlock extends BaseBlock {
  type: "image";
  src: string;
  alt: string;
  width?: number | string; // px or % (e.g. "100%")
  height?: number | string;
  href?: string;
  borderRadius?: number;
}

export interface ButtonBlock extends BaseBlock {
  type: "button";
  text: string;
  href: string;
  backgroundColor?: string;
  color?: string;
  borderRadius?: number;
  fontSize?: number;
  fontWeight?: string;
  paddingX?: number;
  paddingY?: number;
  borderWidth?: number;
  borderColor?: string;
  width?: "auto" | "full";
}

// ─── Layout Blocks ─────────────────────────────────

export interface DividerBlock extends BaseBlock {
  type: "divider";
  color?: string;
  thickness?: number;
}

export interface SpacerBlock extends BaseBlock {
  type: "spacer";
  height: number;
}

export interface ColumnsBlock extends BaseBlock {
  type: "columns";
  columns: {
    width: string;
    blocks: EmailBlock[];
  }[];
  gap?: number;
}

export interface ContainerBlock extends BaseBlock {
  type: "container";
  blocks: EmailBlock[];
}

// ─── Compound Blocks ───────────────────────────────

export interface HeaderBlock extends BaseBlock {
  type: "header";
  preset: string;
  logoSrc?: string;
  logoAlt?: string;
  title?: string;
  subtitle?: string;
  navLinks?: { label: string; url: string }[];
  backgroundColor?: string;
  alignment?: "left" | "center" | "right";
}

export interface FooterBlock extends BaseBlock {
  type: "footer";
  preset: string;
  companyName?: string;
  address?: string;
  text?: string;
  links?: { label: string; url: string }[];
  unsubscribeUrl?: string;
  socialLinks?: { platform: string; url: string }[];
  copyright?: string;
}

export interface SocialBlock extends BaseBlock {
  type: "social";
  links: { platform: string; url: string }[];
  iconStyle?: "circle" | "square" | "plain";
  iconSize?: number;
  iconColor?: string;
  spacing?: number;
}

// ─── Data Blocks ──────────────────────────────────

export interface TableBlock extends BaseBlock {
  type: "table";
  headers: string[];
  rows: string[][];
  columnWidths?: string[]; // e.g. ["40%", "30%", "30%"]
  headerBg?: string;
  headerColor?: string;
  borderColor?: string;
  fontSize?: number;
  striped?: boolean;
}

export interface QuoteBlock extends BaseBlock {
  type: "quote";
  content: string;
  author?: string;
  role?: string;
  accentColor?: string;
  fontSize?: number;
}

export interface VideoBlock extends BaseBlock {
  type: "video";
  thumbnailUrl: string;
  videoUrl: string;
  alt?: string;
  width?: number;
  borderRadius?: number;
}

export interface CardBlock extends BaseBlock {
  type: "card";
  imageSrc?: string;
  title: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  buttonColor?: string;
  imageHeight?: number;
  borderRadius?: number;
}

export interface HeroBlock extends BaseBlock {
  type: "hero";
  imageSrc?: string;
  title: string;
  subtitle?: string;
  buttonText?: string;
  buttonUrl?: string;
  buttonColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
}

export interface SignatureBlock extends BaseBlock {
  type: "signature";
  name: string;
  role?: string;
  company?: string;
  email?: string;
  phone?: string;
  photoUrl?: string;
  websiteUrl?: string;
}

export interface MenuBlock extends BaseBlock {
  type: "menu";
  items: { label: string; url: string }[];
  separator?: string;
  fontSize?: number;
  color?: string;
}

export interface RawHtmlBlock extends BaseBlock {
  type: "rawhtml";
  html: string;
}

// ─── Phase 2 Blocks ───────────────────────────────

export interface CountdownBlock extends BaseBlock {
  type: "countdown";
  targetDate: string; // ISO date string
  label?: string;
  backgroundColor?: string;
  textColor?: string;
}

export interface RatingBlock extends BaseBlock {
  type: "rating";
  value: number; // 1-5
  maxStars?: number;
  starColor?: string;
  size?: number;
  label?: string;
}

export interface ProgressBlock extends BaseBlock {
  type: "progress";
  value: number; // 0-100
  label?: string;
  barColor?: string;
  backgroundColor?: string;
  height?: number;
  showPercent?: boolean;
}

export interface BadgeBlock extends BaseBlock {
  type: "badge";
  text: string;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number;
  borderRadius?: number;
}

export interface AccordionBlock extends BaseBlock {
  type: "accordion";
  items: { title: string; content: string }[];
  accentColor?: string;
}

export interface MapBlock extends BaseBlock {
  type: "map";
  address: string;
  zoom?: number;
  width?: number;
  height?: number;
  borderRadius?: number;
}

// ─── Meta Blocks ───────────────────────────────────

export interface PreviewBlock extends BaseBlock {
  type: "preview";
  text: string;
}

// ─── Union Types ───────────────────────────────────

export type EmailBlock =
  | TextBlock
  | HeadingBlock
  | LinkBlock
  | ListBlock
  | MarkdownBlock
  | CodeBlockBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | SpacerBlock
  | ColumnsBlock
  | ContainerBlock
  | HeaderBlock
  | FooterBlock
  | SocialBlock
  | TableBlock
  | QuoteBlock
  | VideoBlock
  | CardBlock
  | HeroBlock
  | SignatureBlock
  | MenuBlock
  | RawHtmlBlock
  | CountdownBlock
  | RatingBlock
  | ProgressBlock
  | BadgeBlock
  | AccordionBlock
  | MapBlock
  | PreviewBlock;

export interface EmailDocument {
  settings: {
    width: number;
    backgroundColor: string;
    fontFamily: string;
    previewText?: string;
  };
  blocks: EmailBlock[];
}

export type BlockType = EmailBlock["type"];

// ─── Block Definitions (sidebar) ───────────────────

export interface BlockDefinition {
  type: BlockType;
  label: string;
  icon: string;
  category: "content" | "media" | "layout" | "compound" | "meta";
}

export const BLOCK_DEFINITIONS: BlockDefinition[] = [
  // Content
  { type: "text", label: msg("Text"), icon: "type", category: "content" },
  { type: "heading", label: msg("Heading"), icon: "heading", category: "content" },
  { type: "link", label: msg("Link"), icon: "link", category: "content" },
  { type: "list", label: msg("List"), icon: "list", category: "content" },
  { type: "quote", label: msg("Quote"), icon: "quote", category: "content" },
  { type: "markdown", label: msg("Markdown"), icon: "file-text", category: "content" },
  { type: "codeblock", label: msg("Code"), icon: "code", category: "content" },
  // Media
  { type: "image", label: msg("Image"), icon: "image", category: "media" },
  { type: "button", label: msg("Button"), icon: "mouse-pointer-click", category: "media" },
  { type: "video", label: msg("Video"), icon: "play", category: "media" },
  { type: "card", label: msg("Card"), icon: "card", category: "media" },
  { type: "hero", label: msg("Hero"), icon: "hero", category: "media" },
  // Layout
  { type: "columns", label: msg("Columns"), icon: "columns-2", category: "layout" },
  { type: "container", label: msg("Container"), icon: "box", category: "layout" },
  { type: "table", label: msg("Table"), icon: "table", category: "layout" },
  { type: "spacer", label: msg("Spacer"), icon: "move-vertical", category: "layout" },
  { type: "divider", label: msg("Divider"), icon: "minus", category: "layout" },
  // Compound
  { type: "header", label: msg("Header"), icon: "panel-top", category: "compound" },
  { type: "footer", label: msg("Footer"), icon: "panel-bottom", category: "compound" },
  { type: "social", label: msg("Social"), icon: "share-2", category: "compound" },
  { type: "menu", label: msg("Menu"), icon: "menu", category: "compound" },
  { type: "signature", label: msg("Signature"), icon: "signature", category: "compound" },
  // Data
  { type: "countdown", label: msg("Countdown"), icon: "timer", category: "media" },
  { type: "rating", label: msg("Rating"), icon: "star", category: "media" },
  { type: "progress", label: msg("Progress"), icon: "progress", category: "media" },
  { type: "badge", label: msg("Badge"), icon: "badge", category: "content" },
  { type: "accordion", label: msg("Accordion"), icon: "accordion", category: "content" },
  { type: "map", label: msg("Map"), icon: "map", category: "media" },
  // Meta
  { type: "preview", label: msg("Preview Text"), icon: "eye", category: "meta" },
  { type: "rawhtml", label: msg("Raw HTML"), icon: "code-xml", category: "meta" },
];

export const BLOCK_CATEGORIES = [
  { key: "content", label: msg("Content") },
  { key: "media", label: msg("Media") },
  { key: "layout", label: msg("Layout") },
  { key: "compound", label: msg("Compound") },
  { key: "meta", label: msg("Meta") },
] as const;

/**
 * Name of each block type as the editor shows it ("Text block, 2 of 4").
 * Translate with t(blockTypeName(type)).
 */
const BLOCK_TYPE_NAMES: Record<BlockType, string> = {
  text: msg("Text"),
  heading: msg("Heading"),
  link: msg("Link"),
  list: msg("List"),
  markdown: msg("Markdown"),
  codeblock: msg("Codeblock"),
  image: msg("Image"),
  button: msg("Button"),
  divider: msg("Divider"),
  spacer: msg("Spacer"),
  columns: msg("Columns"),
  container: msg("Container"),
  header: msg("Header"),
  footer: msg("Footer"),
  social: msg("Social"),
  table: msg("Table"),
  quote: msg("Quote"),
  video: msg("Video"),
  card: msg("Card"),
  hero: msg("Hero"),
  signature: msg("Signature"),
  menu: msg("Menu"),
  rawhtml: msg("Rawhtml"),
  countdown: msg("Countdown"),
  rating: msg("Rating"),
  progress: msg("Progress"),
  badge: msg("Badge"),
  accordion: msg("Accordion"),
  map: msg("Map"),
  preview: msg("Preview"),
};

export function blockTypeName(type: string): string {
  return BLOCK_TYPE_NAMES[type as BlockType] ?? type.charAt(0).toUpperCase() + type.slice(1);
}


// ─── Default Block Factory ─────────────────────────

export function createDefaultBlock(type: BlockType): EmailBlock {
  const id = crypto.randomUUID().slice(0, 8);
  switch (type) {
    case "text":
      return { id, type, content: "Edit this text...", fontSize: 16, color: "#4B4B4B", lineHeight: 1.6 };
    case "heading":
      return { id, type, content: "Heading", level: 2, color: "#1A1A1A" };
    case "link":
      return { id, type, text: "Click here", href: "#", color: "#B8401F", fontSize: 14, underline: true };
    case "list":
      return { id, type, listType: "unordered", items: ["Item 1", "Item 2", "Item 3"], fontSize: 14, color: "#4B4B4B" };
    case "markdown":
      return { id, type, content: "**Bold** and *italic* text with [links](https://example.com)." };
    case "codeblock":
      return { id, type, code: "const greeting = 'Hello!';", language: "javascript" };
    case "image":
      return { id, type, src: "", alt: "Image", width: 600 };
    case "button":
      return { id, type, text: "Click me", href: "#", backgroundColor: "#B8401F", color: "#FFFFFF", borderRadius: 6, fontSize: 14, paddingX: 28, paddingY: 12, styles: { textAlign: "center" } };
    case "divider":
      return { id, type, color: "#E5E5E3", thickness: 1 };
    case "spacer":
      return { id, type, height: 24 };
    case "columns":
      return { id, type, columns: [{ width: "50%", blocks: [] }, { width: "50%", blocks: [] }], gap: 16 };
    case "container":
      return { id, type, blocks: [], styles: { padding: "16px", backgroundColor: "#FFFFFF" } };
    case "header":
      return { id, type, preset: "logo-centered", title: "Company Name", alignment: "center" };
    case "footer":
      return { id, type, preset: "minimal", companyName: "Company, Inc.", copyright: "All rights reserved.", unsubscribeUrl: "#" };
    case "social":
      return { id, type, links: [{ platform: "twitter", url: "#" }, { platform: "linkedin", url: "#" }, { platform: "instagram", url: "#" }], iconStyle: "circle", iconSize: 32 };
    case "table":
      return { id, type, headers: ["Item", "Quantity", "Price"], rows: [["Product A", "1", "$29.00"], ["Product B", "2", "$49.00"]], headerBg: "#1A1A1A", headerColor: "#FFFFFF", borderColor: "#E5E5E3", fontSize: 13, striped: true };
    case "quote":
      return { id, type, content: "This product has completely transformed our workflow. Highly recommended!", author: "Jane Smith", role: "CEO, Acme Corp", accentColor: "#B8401F", fontSize: 16 };
    case "video":
      return { id, type, thumbnailUrl: "", videoUrl: "#", alt: "Watch video", width: 600, borderRadius: 8 };
    case "card":
      return { id, type, title: "Card Title", description: "Brief description of this card content.", buttonText: "Learn more", buttonUrl: "#", buttonColor: "#B8401F", imageHeight: 180, borderRadius: 8 };
    case "hero":
      return { id, type, title: "Big Announcement", subtitle: "Your subtitle text goes here with a brief description.", buttonText: "Get Started", buttonUrl: "#", buttonColor: "#B8401F", overlayColor: "#000000", textColor: "#FFFFFF", height: 300 };
    case "signature":
      return { id, type, name: "John Doe", role: "Marketing Manager", company: "Acme Corp", email: "john@acme.com", phone: "+1 (555) 123-4567" };
    case "menu":
      return { id, type, items: [{ label: "Home", url: "#" }, { label: "Products", url: "#" }, { label: "About", url: "#" }, { label: "Contact", url: "#" }], separator: "·", fontSize: 13, color: "#4B4B4B" };
    case "rawhtml":
      return { id, type, html: "<!-- Your custom HTML here -->\n<p style=\"color: #666;\">Custom content</p>" };
    case "countdown": {
      const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      return { id, type, targetDate: future, label: "Offer ends in", backgroundColor: "#1A1A1A", textColor: "#FFFFFF" };
    }
    case "rating":
      return { id, type, value: 4, maxStars: 5, starColor: "#F59E0B", size: 24, label: "Customer rating" };
    case "progress":
      return { id, type, value: 65, label: "Step 2 of 3", barColor: "#B8401F", backgroundColor: "#E5E5E3", height: 8, showPercent: true };
    case "badge":
      return { id, type, text: "NEW", backgroundColor: "#B8401F", textColor: "#FFFFFF", fontSize: 11, borderRadius: 4 };
    case "accordion":
      return { id, type, items: [{ title: "What is MailCraft?", content: "A free email template builder with visual drag & drop." }, { title: "Is it really free?", content: "Yes! Build up to 6 templates for free." }], accentColor: "#B8401F" };
    case "map":
      return { id, type, address: "San Francisco, CA", zoom: 14, width: 600, height: 200, borderRadius: 8 };
    case "preview":
      return { id, type, text: "Preview text shown in email clients..." };
  }
}
