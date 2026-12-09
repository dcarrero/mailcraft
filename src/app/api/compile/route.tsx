import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { renderEmailDocument } from "@/lib/rendering/render-template";
import {
  TemplateLimitError,
  TemplateRenderError,
  MAX_SOURCE_SIZE,
} from "@/lib/rendering/safe-jsx-renderer";
import { isRenderBlocked, recordSlowRender } from "@/lib/rendering/render-guard";
import { getT } from "@/lib/i18n/server";

const MAX_BODY_BYTES = MAX_SOURCE_SIZE + 10_000;

/** Read the body with a real byte limit (Content-Length can be absent). */
async function readBodyLimited(request: NextRequest): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Compile a visual document (visualJson) to HTML for the editor preview.
 *
 * SECURITY: accepts data only, never code. The JSX is generated server-side
 * from the document and interpreted (not executed) by safe-jsx-renderer.
 */
export async function POST(request: NextRequest) {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) {
    return NextResponse.json({ error: t("Unauthorized") }, { status: 401 });
  }

  const limit = rateLimit(`compile:${session.user.id}`, 120, 60_000);
  if (limit.limited) {
    return NextResponse.json({ error: t("Too many requests") }, { status: 429 });
  }

  if (isRenderBlocked(session.user.id)) {
    return NextResponse.json(
      { error: t("Too many templates that are too complex to render. Try again later.") },
      { status: 429 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: t("Payload too large") }, { status: 413 });
  }
  const raw = await readBodyLimited(request);
  if (raw === null) {
    return NextResponse.json({ error: t("Payload too large") }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: t("Invalid JSON") }, { status: 400 });
  }

  try {
    const document = (body as { document?: unknown } | null)?.document;
    const { html } = await renderEmailDocument(document as never);
    return NextResponse.json({ html });
  } catch (err) {
    if (err instanceof TemplateLimitError && err.timedOut) recordSlowRender(session.user.id);
    const message =
      err instanceof TemplateRenderError ? err.translated(t) : t("Compilation failed");
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
