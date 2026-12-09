"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { firstError } from "@/lib/validation";

const profileNameSchema = z
  .string()
  .trim()
  .min(1, "Name cannot be empty")
  .max(100, "Name is too long (max 100 characters)");

export async function updateProfile(
  name: string
): Promise<{ error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "You must be signed in" };

  const parsed = profileNameSchema.safeParse(name);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const trimmed = parsed.data;

  await prisma.user.update({
    where: { id: session.user.id },
    data: { name: trimmed },
  });

  return {};
}
