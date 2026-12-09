"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { withLocks } from "@/lib/db/lock";
import { quotaLockKey } from "@/lib/plans";
import { brandKitSchema, brandKitUpdateSchema, firstError, idSchema } from "@/lib/validation";
import { getT } from "@/lib/i18n/server";

export interface BrandKitData {
  id: string;
  name: string;
  primaryColor: string | null;
  secondaryColor: string | null;
  logoUrl: string | null;
  fontFamily: string | null;
  footerHtml: string | null;
  createdAt: Date;
}

export async function getBrandKits(): Promise<BrandKitData[]> {
  const session = await auth();
  if (!session?.user?.id) return [];

  return prisma.brandKit.findMany({
    where: { userId: session.user.id, deletedAt: null },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      primaryColor: true,
      secondaryColor: true,
      logoUrl: true,
      fontFamily: true,
      footerHtml: true,
      createdAt: true,
    },
  });
}

export async function createBrandKit(data: {
  name: string;
  primaryColor?: string;
  secondaryColor?: string;
  logoUrl?: string;
  fontFamily?: string;
  footerHtml?: string;
}): Promise<{ error?: string; id?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  const parsed = brandKitSchema.safeParse(data);
  if (!parsed.success) return { error: firstError(parsed.error, t) };
  data = parsed.data;

  const userId = session.user.id;
  return withLocks([quotaLockKey(userId)], async (tx) => {
    const kitCount = await tx.brandKit.count({
      where: { userId, deletedAt: null },
    });
    if (kitCount >= 50) return { error: t("You can have up to {max} brand kits", { max: 50 }) };

    const kit = await tx.brandKit.create({
      data: {
        name: data.name.trim(),
        primaryColor: data.primaryColor || null,
        secondaryColor: data.secondaryColor || null,
        logoUrl: data.logoUrl || null,
        fontFamily: data.fontFamily || null,
        footerHtml: data.footerHtml || null,
        userId,
      },
    });

    return { id: kit.id };
  });
}

export async function updateBrandKit(
  id: string,
  data: {
    name?: string;
    primaryColor?: string;
    secondaryColor?: string;
    logoUrl?: string;
    fontFamily?: string;
    footerHtml?: string;
  }
): Promise<{ error?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  if (!idSchema.safeParse(id).success) return { error: t("Not found") };
  const parsed = brandKitUpdateSchema.safeParse(data);
  if (!parsed.success) return { error: firstError(parsed.error, t) };
  data = parsed.data;

  const kit = await prisma.brandKit.findFirst({
    where: { id, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!kit) return { error: t("Not found") };

  await prisma.brandKit.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.primaryColor !== undefined && { primaryColor: data.primaryColor || null }),
      ...(data.secondaryColor !== undefined && { secondaryColor: data.secondaryColor || null }),
      ...(data.logoUrl !== undefined && { logoUrl: data.logoUrl || null }),
      ...(data.fontFamily !== undefined && { fontFamily: data.fontFamily || null }),
      ...(data.footerHtml !== undefined && { footerHtml: data.footerHtml || null }),
      updatedAt: new Date(),
    },
  });

  return {};
}

export async function deleteBrandKit(id: string): Promise<{ error?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  if (!idSchema.safeParse(id).success) return { error: t("Not found") };
  const kit = await prisma.brandKit.findFirst({
    where: { id, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!kit) return { error: t("Not found") };

  await prisma.brandKit.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  // Unlink any templates using this kit
  await prisma.template.updateMany({
    where: { brandKitId: id, userId: session.user.id },
    data: { brandKitId: null },
  });

  return {};
}

export async function assignBrandKit(
  templateId: string,
  brandKitId: string | null
): Promise<{ error?: string }> {
  const session = await auth();
  const t = await getT();
  if (!session?.user?.id) return { error: t("You must be signed in") };

  if (!idSchema.safeParse(templateId).success) return { error: t("Not found") };
  const template = await prisma.template.findFirst({
    where: { id: templateId, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!template) return { error: t("Not found") };

  // The brand kit must belong to the same user
  if (brandKitId !== null) {
    if (!idSchema.safeParse(brandKitId).success) return { error: t("Not found") };
    const kit = await prisma.brandKit.findFirst({
      where: { id: brandKitId, userId: session.user.id, deletedAt: null },
      select: { id: true },
    });
    if (!kit) return { error: t("Not found") };
  }

  await prisma.template.update({
    where: { id: templateId },
    data: { brandKitId },
  });

  return {};
}
