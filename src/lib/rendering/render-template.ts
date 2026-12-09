import type { EmailDocument } from "@/components/editor/visual/types";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { renderJsxSource, TemplateRenderError, MAX_SOURCE_SIZE } from "./safe-jsx-renderer";

const MAX_BLOCKS = 500;

/** Minimal structural check of a visual document coming from the client. */
export function assertEmailDocument(value: unknown): asserts value is EmailDocument {
  if (!value || typeof value !== "object") {
    throw new TemplateRenderError("Invalid document");
  }
  const doc = value as Record<string, unknown>;
  const settings = doc.settings as Record<string, unknown> | undefined;
  if (!settings || typeof settings !== "object" || !Array.isArray(doc.blocks)) {
    throw new TemplateRenderError("Invalid document: missing settings or blocks");
  }
  if (doc.blocks.length > MAX_BLOCKS) {
    throw new TemplateRenderError(`Document exceeds ${MAX_BLOCKS} blocks`);
  }
  if (JSON.stringify(value).length > MAX_SOURCE_SIZE) {
    throw new TemplateRenderError("Document is too large");
  }
}

/** visualJson → JSX source + HTML. Never executes any code. */
export async function renderEmailDocument(
  doc: EmailDocument
): Promise<{ codeJsx: string; html: string }> {
  assertEmailDocument(doc);
  let codeJsx: string;
  try {
    codeJsx = documentToJsx(doc);
  } catch {
    throw new TemplateRenderError("Invalid document blocks");
  }
  const html = await renderJsxSource(codeJsx);
  return { codeJsx, html };
}

/**
 * Render a stored template: prefer the visual document (source of truth),
 * fall back to the stored JSX source (interpreted, never executed).
 */
export async function renderStoredTemplate(template: {
  visualJson: unknown;
  codeJsx: string | null;
}): Promise<string | null> {
  if (template.visualJson) {
    const { html } = await renderEmailDocument(template.visualJson as EmailDocument);
    return html;
  }
  if (template.codeJsx) return renderJsxSource(template.codeJsx);
  return null;
}
