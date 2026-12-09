import type { Plan } from "@/generated/prisma";
import { prisma } from "@/lib/db";

/** Plan limits, enforced on the server. `null` means unlimited. */
export const PLAN_LIMITS: Record<Plan, { templates: number | null }> = {
  FREE: { templates: 6 },
  PRO: { templates: null },
  TEAM: { templates: null },
};

/** Returns an error message if the user cannot create another template. */
export async function checkTemplateQuota(userId: string): Promise<string | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { plan: true },
  });
  const limit = PLAN_LIMITS[user?.plan ?? "FREE"].templates;
  if (limit === null) return null;

  const count = await prisma.template.count({
    where: { userId, deletedAt: null },
  });
  return count >= limit
    ? `Your plan allows up to ${limit} templates. Delete one to create another.`
    : null;
}
