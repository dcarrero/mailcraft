import type { Plan } from "@/generated/prisma";
import { prisma } from "@/lib/db";
import type { Tx } from "@/lib/db/lock";
import { makeT, type T } from "@/lib/i18n/translate";

/** Plan limits, enforced on the server. `null` means unlimited. */
export const PLAN_LIMITS: Record<Plan, { templates: number | null }> = {
  FREE: { templates: 6 },
  PRO: { templates: null },
  TEAM: { templates: null },
};

/**
 * Returns an error message if the user cannot create another template,
 * in the language of `t` (pass `await getT()`; English by default).
 * Call it inside `withLocks([quotaLockKey(userId)], tx => ...)` together
 * with the insert, so concurrent requests cannot exceed the limit.
 */
export async function checkTemplateQuota(
  userId: string,
  db: Tx | typeof prisma = prisma,
  t: T = makeT(null)
): Promise<string | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { plan: true },
  });
  const limit = PLAN_LIMITS[user?.plan ?? "FREE"].templates;
  if (limit === null) return null;

  const count = await db.template.count({
    where: { userId, deletedAt: null },
  });
  return count >= limit
    ? t("Your plan allows up to {limit} templates. Delete one to create another.", { limit })
    : null;
}

/** Advisory lock key for anything that counts a user's resources. */
export function quotaLockKey(userId: string): string {
  return `quota:${userId}`;
}
