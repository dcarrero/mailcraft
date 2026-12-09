"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { render } from "@react-email/render";
import { getGalleryTemplateBySlug } from "./loader";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { checkTemplateQuota } from "@/lib/plans";

export async function cloneGalleryTemplate(
  slug: string
): Promise<{ error?: string; templateId?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "You must be signed in" };

  const userId = session.user.id;
  if (typeof slug !== "string" || slug.length > 100) return { error: "Template not found" };

  const quotaError = await checkTemplateQuota(userId);
  if (quotaError) return { error: quotaError };

  const gallery = await getGalleryTemplateBySlug(slug);
  if (!gallery) return { error: "Template not found" };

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

  // Generate unique slug
  let userSlug = metadata.slug;
  const existing = await prisma.template.findUnique({
    where: { userId_slug: { userId, slug: userSlug } },
  });
  if (existing) {
    userSlug = `${metadata.slug}-${Date.now().toString(36)}`;
  }

  const template = await prisma.template.create({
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
}
