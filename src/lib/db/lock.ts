import type { Prisma } from "@/generated/prisma";
import { prisma } from "@/lib/db";

export type Tx = Prisma.TransactionClient;

/**
 * Run `fn` in a transaction holding PostgreSQL advisory locks on `keys`.
 * Use it for "check, then write" sequences (quotas, rate limits) so
 * concurrent requests cannot all pass the check before any of them writes.
 * Locks are released when the transaction ends.
 */
export async function withLocks<T>(keys: string[], fn: (tx: Tx) => Promise<T>): Promise<T> {
  // Sorted to always lock in the same order (no deadlocks)
  const sorted = [...new Set(keys)].sort();
  return prisma.$transaction(
    async (tx) => {
      for (const key of sorted) {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${key}))`;
      }
      return fn(tx);
    },
    { maxWait: 10_000, timeout: 20_000 }
  );
}
