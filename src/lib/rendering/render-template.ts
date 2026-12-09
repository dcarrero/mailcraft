import type { EmailDocument } from "@/components/editor/visual/types";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { renderJsxSource, TemplateRenderError } from "./safe-jsx-renderer";
import { emailDocumentSchema, firstError } from "@/lib/validation";

/** Full validation of a visual document coming from the client. */
export function assertEmailDocument(value: unknown): asserts value is EmailDocument {
  const parsed = emailDocumentSchema.safeParse(value);
  if (!parsed.success) {
    throw new TemplateRenderError(`Invalid document: ${firstError(parsed.error)}`);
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
