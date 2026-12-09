"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import type { EmailDocument } from "@/components/editor/visual/types";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { generatePlainText } from "@/lib/export/html-export";
import { renderEmailDocument } from "@/lib/rendering/render-template";
import { emailDocumentSchema, firstError, idSchema, templateNameSchema } from "@/lib/validation";
import { checkTemplateQuota, quotaLockKey } from "@/lib/plans";
import { withLocks } from "@/lib/db/lock";
import { rateLimit } from "@/lib/rate-limit";
import { TemplateLimitError } from "@/lib/rendering/safe-jsx-renderer";
import { isRenderBlocked, recordSlowRender } from "@/lib/rendering/render-guard";
import { getT } from "@/lib/i18n/server";

// ─── Save visual template (source of truth) ───────

export async function saveVisualTemplate(
  templateId: string,
  input: EmailDocument
): Promise<{ error?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  if (!idSchema.safeParse(templateId).success) return { error: t("Template not found") };
  if (rateLimit(`save:${session.user.id}`, 60, 60_000).limited) {
    return { error: t("Saving too often. Please wait a moment.") };
  }
  if (isRenderBlocked(session.user.id)) {
    return { error: t("Too many templates that are too complex to render. Try again later.") };
  }
  const parsed = emailDocumentSchema.safeParse(input);
  if (!parsed.success) return { error: t("Invalid template document: {details}", { details: firstError(parsed.error, t) }) };
  const visualJson = parsed.data as unknown as EmailDocument;

  const template = await prisma.template.findFirst({
    where: { id: templateId, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!template) return { error: t("Template not found") };

  // Validate + render server-side (interpreted, never executed)
  let codeJsx: string;
  let htmlOutput: string | null = null;
  let textOutput: string | null = null;
  try {
    codeJsx = documentToJsx(visualJson);
  } catch {
    return { error: t("Invalid template document") };
  }
  try {
    const rendered = await renderEmailDocument(visualJson);
    htmlOutput = rendered.html;
    textOutput = generatePlainText(rendered.html);
  } catch (err) {
    // Too expensive to render: refuse to store it
    if (err instanceof TemplateLimitError) {
      if (err.timedOut) recordSlowRender(session.user.id);
      return { error: err.translated(t) };
    }
    // Other errors are non-fatal: keep the document, HTML is regenerated on export
  }

  await prisma.template.update({
    where: { id: templateId },
    data: {
      visualJson: visualJson as unknown as object,
      codeJsx,
      htmlOutput,
      textOutput,
      updatedAt: new Date(),
    },
  });

  return {};
}

// ─── Create new template ──────────────────────────

export async function createTemplate(
  rawName: string
): Promise<{ error?: string; templateId?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  const userId = session.user.id;
  const parsedName = templateNameSchema.safeParse(rawName);
  if (!parsedName.success) return { error: firstError(parsedName.error, t) };
  const name = parsedName.data;

  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;

  // Default visual document
  const defaultDoc: EmailDocument = {
    settings: {
      width: 600,
      backgroundColor: "#FAFAF8",
      fontFamily: "Arial, sans-serif",
    },
    blocks: [
      {
        id: crypto.randomUUID().slice(0, 8),
        type: "header",
        preset: "logo-centered",
        title: name,
        alignment: "center",
      },
      {
        id: crypto.randomUUID().slice(0, 8),
        type: "text",
        content: "Start editing your email template here.",
        fontSize: 16,
        color: "#4B4B4B",
        lineHeight: 1.6,
      },
      {
        id: crypto.randomUUID().slice(0, 8),
        type: "button",
        text: "Call to Action",
        href: "#",
        backgroundColor: "#B8401F",
        color: "#FFFFFF",
        borderRadius: 6,
        fontSize: 14,
        paddingX: 28,
        paddingY: 12,
      },
      {
        id: crypto.randomUUID().slice(0, 8),
        type: "footer",
        preset: "minimal",
        companyName: "Company, Inc.",
        copyright: "All rights reserved.",
        unsubscribeUrl: "#",
      },
    ],
  };

  const codeJsx = documentToJsx(defaultDoc);

  // Quota check, duplicate check and insert under one per-user lock
  return withLocks([quotaLockKey(userId)], async (tx) => {
    const quotaError = await checkTemplateQuota(userId, tx, t);
    if (quotaError) return { error: quotaError };

    const existing = await tx.template.findFirst({
      where: { userId, name, deletedAt: null },
      select: { id: true },
    });
    if (existing) {
      return { error: t("A template named \"{name}\" already exists", { name }) };
    }

    const template = await tx.template.create({
      data: {
        name,
        slug,
        visualJson: defaultDoc as unknown as object,
        codeJsx,
        userId,
      },
    });
    return { templateId: template.id };
  });
}

// ─── Delete template (soft delete) ──────────────

export async function deleteTemplate(
  templateId: string
): Promise<{ error?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  if (!idSchema.safeParse(templateId).success) return { error: t("Template not found") };
  const template = await prisma.template.findFirst({
    where: { id: templateId, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!template) return { error: t("Template not found") };

  await prisma.template.update({
    where: { id: templateId },
    data: { deletedAt: new Date() },
  });

  return {};
}
