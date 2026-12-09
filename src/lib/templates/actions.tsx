"use server";

import { auth } from "@/lib/auth";
import { render } from "@react-email/render";
import { getGalleryTemplateBySlug } from "./loader";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { checkTemplateQuota, quotaLockKey } from "@/lib/plans";
import { withLocks } from "@/lib/db/lock";
import { getT } from "@/lib/i18n/server";

export async function cloneGalleryTemplate(
  slug: string
): Promise<{ error?: string; templateId?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  const userId = session.user.id;
  if (typeof slug !== "string" || slug.length > 100) return { error: t("Template not found") };

  const gallery = await getGalleryTemplateBySlug(slug);
  if (!gallery) return { error: t("Template not found") };

  const { metadata, component: Component, visualJson, sourceCode } = gallery;

  // Render HTML
  let htmlOutput: string | null = null;
  try {
    htmlOutput = await render(<Component />);
  } catch { /* non-fatal */ }

  // Use visualJson from parser, or generate codeJsx from source
  const codeJsx = visualJson
    ? documentToJsx(visualJson)
    : sourceCode;

  // Quota check, slug choice and insert under one per-user lock
  return withLocks([quotaLockKey(userId)], async (tx) => {
    const quotaError = await checkTemplateQuota(userId, tx, t);
    if (quotaError) return { error: quotaError };

    // Generate unique slug
    let userSlug = metadata.slug;
    const existing = await tx.template.findUnique({
      where: { userId_slug: { userId, slug: userSlug } },
      select: { id: true },
    });
    if (existing) {
      userSlug = `${metadata.slug}-${crypto.randomUUID().slice(0, 8)}`;
    }

    const template = await tx.template.create({
      data: {
        name: metadata.name,
        slug: userSlug,
        description: metadata.description,
        category: metadata.category,
        tags: metadata.tags,
        codeJsx,
        htmlOutput,
        visualJson: visualJson as unknown as object ?? undefined,
        userId,
      },
    });

    return { templateId: template.id };
  });
}
