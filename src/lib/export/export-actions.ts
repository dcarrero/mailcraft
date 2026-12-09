"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { addBadgeToHtml, generatePlainText } from "./html-export";
import { sendEmail } from "@/lib/email/send";
import { rateLimit } from "@/lib/rate-limit";
import { consumeRateLimits, envLimit } from "@/lib/rate-limit-db";
import { idSchema } from "@/lib/validation";
import { renderStoredTemplate } from "@/lib/rendering/render-template";
import { TemplateRenderError } from "@/lib/rendering/safe-jsx-renderer";
import { getT } from "@/lib/i18n/server";
import type { T } from "@/lib/i18n/translate";

// One plain address: no lists, display names or header tricks
const SINGLE_EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

async function compileStored(template: { visualJson: unknown; codeJsx: string | null }, t: T) {
  try {
    return { html: await renderStoredTemplate(template) };
  } catch (err) {
    return { error: err instanceof TemplateRenderError ? err.translated(t) : t("Failed to compile template") };
  }
}

export async function exportHtml(
  templateId: string
): Promise<{ error?: string; html?: string; text?: string; name?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };
  if (!idSchema.safeParse(templateId).success) return { error: t("Template not found") };
  if (rateLimit(`export:${session.user.id}`, 30, 60_000).limited) {
    return { error: t("Too many exports. Please wait a minute.") };
  }

  const template = await prisma.template.findUnique({
    where: { id: templateId, userId: session.user.id, deletedAt: null },
    select: { name: true, htmlOutput: true, codeJsx: true, visualJson: true },
  });
  if (!template) return { error: t("Template not found") };

  // Get compiled HTML — use cached or compile fresh
  let html = template.htmlOutput;
  if (!html) {
    const compiled = await compileStored(template, t);
    if (compiled.error) return { error: t("Compile error: {details}", { details: compiled.error }) };
    html = compiled.html ?? null;
    if (html) {
      // Cache the compiled HTML
      await prisma.template.update({
        where: { id: templateId },
        data: { htmlOutput: html },
      });
    }
  }

  if (!html) return { error: t("No HTML content available. Edit the template first.") };

  const finalHtml = addBadgeToHtml(html);
  const text = generatePlainText(finalHtml);

  // Log the export
  await prisma.exportLog.create({
    data: {
      destination: "HTML_DOWNLOAD",
      status: "SUCCESS",
      templateId,
      userId: session.user.id,
    },
  });

  return { html: finalHtml, text, name: template.name };
}

const TEST_EMAILS_PER_DAY = 20;
const TEST_EMAILS_PER_MINUTE = 3;

/**
 * Send a test of the template to the signed-in user's own email address.
 *
 * SECURITY: the recipient is never taken from the client, so this cannot
 * be used to send arbitrary HTML from our domain to third parties.
 * Attempts are capped per minute (memory) and per day (database).
 */
export async function sendTestEmail(
  templateId: string
): Promise<{ error?: string; success?: boolean; sentTo?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };
  if (!idSchema.safeParse(templateId).success) return { error: t("Template not found") };
  const userId = session.user.id;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true },
  });
  const toEmail = user?.email?.trim();
  if (!toEmail || !SINGLE_EMAIL.test(toEmail)) {
    return { error: t("Your account has no valid email address") };
  }

  if (rateLimit(`test-email:${userId}`, TEST_EMAILS_PER_MINUTE, 60_000).limited) {
    return { error: t("Too many test emails. Please wait a minute.") };
  }
  const sentToday = await prisma.exportLog.count({
    where: {
      userId,
      destination: "SMTP_TEST",
      createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    },
  });
  if (sentToday >= TEST_EMAILS_PER_DAY) {
    return { error: t("Daily limit of {max} test emails reached", { max: TEST_EMAILS_PER_DAY }) };
  }
  const template = await prisma.template.findUnique({
    where: { id: templateId, userId, deletedAt: null },
    select: { name: true, htmlOutput: true, codeJsx: true, visualJson: true },
  });
  if (!template) return { error: t("Template not found") };

  let html = template.htmlOutput;
  if (!html) {
    const compiled = await compileStored(template, t);
    if (compiled.error) return { error: t("Compile error: {details}", { details: compiled.error }) };
    html = compiled.html ?? null;
  }

  if (!html) return { error: t("No HTML content. Edit the template first.") };

  // Shared cap (consumed last, once everything else checked out) so test emails cannot exhaust the provider quota needed
  // for sign-in links
  const exceeded = await consumeRateLimits([
    { key: "test-email:global", max: envLimit("TEST_EMAIL_GLOBAL_DAILY_LIMIT", 20), windowMs: 24 * 60 * 60 * 1000 },
  ]);
  if (exceeded) {
    return { error: t("Test emails are temporarily unavailable. Please try again tomorrow.") };
  }

  // Log the attempt first so failed sends also count towards the limit
  const log = await prisma.exportLog.create({
    data: {
      destination: "SMTP_TEST",
      status: "PENDING",
      metadata: { to: toEmail },
      templateId,
      userId,
    },
  });

  // Send test email via best available method (SMTP > Resend > console)
  try {
    await sendEmail({
      to: toEmail,
      subject: t("[Test] {name}", { name: template.name.replace(/[\r\n]+/g, " ").slice(0, 150) }),
      html,
    });
    await prisma.exportLog.update({ where: { id: log.id }, data: { status: "SUCCESS" } });
    return { success: true, sentTo: toEmail };
  } catch (err) {
    console.error("sendTestEmail failed:", err);
    await prisma.exportLog.update({ where: { id: log.id }, data: { status: "FAILED" } });
    return { error: t("Failed to send the test email. Please try again later.") };
  }
}
