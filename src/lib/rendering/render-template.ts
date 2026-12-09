import type { EmailDocument } from "@/components/editor/visual/types";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { renderJsxSource, TemplateRenderError } from "./safe-jsx-renderer";
import { emailDocumentSchema, firstError } from "@/lib/validation";
import { msg } from "@/lib/i18n/translate";

/** Full validation of a visual document coming from the client. */
export function assertEmailDocument(value: unknown): asserts value is EmailDocument {
  const parsed = emailDocumentSchema.safeParse(value);
  if (!parsed.success) {
    const err = new TemplateRenderError(msg("Invalid document: {details}"), {
      details: firstError(parsed.error),
    });
    // The validation detail is translated too
    err.translated = (t) => t("Invalid document: {details}", { details: firstError(parsed.error, t) });
    throw err;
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
    throw new TemplateRenderError(msg("Invalid document blocks"));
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
