// ─── Rendering Types ─────────────────────────────────

export interface RenderResult {
  html: string;
  text: string;
}

export interface ValidationError {
  message: string;
  line?: number;
  column?: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

// ─── Email Document (Visual Editor) ──────────────────

export interface EmailDocument {
  settings: {
    width: number;
    backgroundColor: string;
    fontFamily: string;
    previewText?: string;
    brandKitId?: string;
  };
  blocks: EmailBlock[];
}

export type EmailBlock =
  | TextBlock
  | HeadingBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | SpacerBlock
  | ColumnsBlock
  | SocialBlock
  | FooterBlock
  | CodeBlock;

interface BaseBlock {
  id: string;
  type: string;
  locked?: boolean;
  styles?: BlockStyles;
}

export interface BlockStyles {
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  borderRadius?: string;
  textAlign?: "left" | "center" | "right";
}

export interface TextBlock extends BaseBlock {
  type: "text";
  content: string;
  fontSize?: number;
  color?: string;
  lineHeight?: number;
}

export interface HeadingBlock extends BaseBlock {
  type: "heading";
  content: string;
  level?: "h1" | "h2" | "h3" | "h4";
  color?: string;
}

export interface ImageBlock extends BaseBlock {
  type: "image";
  src: string;
  alt: string;
  width?: number;
  height?: number;
  href?: string;
}

export interface ButtonBlock extends BaseBlock {
  type: "button";
  text: string;
  href: string;
  backgroundColor?: string;
  color?: string;
  borderRadius?: number;
  fontSize?: number;
}

export interface DividerBlock extends BaseBlock {
  type: "divider";
}

export interface SpacerBlock extends BaseBlock {
  type: "spacer";
  height?: number;
}

export interface ColumnsBlock extends BaseBlock {
  type: "columns";
  columns: {
    width: string;
    blocks: EmailBlock[];
  }[];
}

export interface SocialBlock extends BaseBlock {
  type: "social";
  networks: {
    name: string;
    href: string;
  }[];
}

export interface FooterBlock extends BaseBlock {
  type: "footer";
  content: string;
}

export interface CodeBlock extends BaseBlock {
  type: "code";
  jsx: string;
}
