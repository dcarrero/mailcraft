import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { renderEmailDocument } from "@/lib/rendering/render-template";
import { TemplateRenderError, MAX_SOURCE_SIZE } from "@/lib/rendering/safe-jsx-renderer";

/**
 * Compile a visual document (visualJson) to HTML for the editor preview.
 *
 * SECURITY: accepts data only, never code. The JSX is generated server-side
 * from the document and interpreted (not executed) by safe-jsx-renderer.
 */
export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limit = rateLimit(`compile:${session.user.id}`, 120, 60_000);
  if (limit.limited) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_SOURCE_SIZE * 2) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    const document = (body as { document?: unknown } | null)?.document;
    const { html } = await renderEmailDocument(document as never);
    return NextResponse.json({ html });
  } catch (err) {
    const message =
      err instanceof TemplateRenderError ? err.message : "Compilation failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
