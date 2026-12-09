"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function updateProfile(
  name: string
): Promise<{ error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "You must be signed in" };

  const trimmed = name.trim();
  if (!trimmed) return { error: "Name cannot be empty" };
  if (trimmed.length > 100) return { error: "Name is too long (max 100 characters)" };

  await prisma.user.update({
    where: { id: session.user.id },
    data: { name: trimmed },
  });

  return {};
}
