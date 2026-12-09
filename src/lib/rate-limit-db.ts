/**
 * Persistent rate limiting backed by PostgreSQL (RateLimitEvent table).
 *
 * Use it for limits that must survive restarts and be shared by every
 * process: anything that costs money or reputation, like sending email.
 * For cheap per-minute throttling, the in-memory `rateLimit` is enough.
 */

import { prisma } from "@/lib/db";
import { withLocks } from "@/lib/db/lock";

export interface RateLimitRule {
  key: string;
  max: number;
  windowMs: number;
}

const RETENTION_MS = 2 * 24 * 60 * 60 * 1000;
const MAX_WINDOW_MS = 24 * 60 * 60 * 1000;

/**
 * Check every rule and, only if none is exceeded, record one event for each.
 * A blocked attempt does not consume quota. Check and record happen under
 * per-key locks, so concurrent requests cannot overshoot a limit.
 * @returns the first rule that was exceeded, or null if allowed.
 */
export async function consumeRateLimits(
  rules: RateLimitRule[]
): Promise<RateLimitRule | null> {
  const now = Date.now();
  for (const rule of rules) {
    if (rule.windowMs > MAX_WINDOW_MS) {
      throw new Error(`Rate limit window for "${rule.key}" exceeds retention`);
    }
  }
  // Each rule key gets one event, even if the same key appears twice
  const keys = [...new Set(rules.map((r) => r.key))];

  const exceeded = await withLocks(keys.map((k) => `rl:${k}`), async (tx) => {
    for (const rule of rules) {
      const count = await tx.rateLimitEvent.count({
        where: { key: rule.key, createdAt: { gte: new Date(now - rule.windowMs) } },
      });
      if (count >= rule.max) return rule;
    }
    await tx.rateLimitEvent.createMany({ data: keys.map((key) => ({ key })) });
    return null;
  });
  if (exceeded) return exceeded;

  // Opportunistic cleanup (~1% of calls)
  if (Math.random() < 0.01) {
    await prisma.rateLimitEvent
      .deleteMany({ where: { createdAt: { lt: new Date(now - RETENTION_MS) } } })
      .catch(() => {});
  }

  return null;
}

/**
 * Best-effort client IP. Never trust the left-most X-Forwarded-For entry:
 * the client controls it. A reverse proxy (Traefik in Easypanel, nginx...)
 * appends the real address at the end of X-Forwarded-For, so that entry is
 * preferred over X-Real-IP, which some proxies pass through untouched.
 * Behind Cloudflare, set TRUSTED_IP_HEADER=cf-connecting-ip.
 * Without a proxy in front, both headers are client-controlled: do not
 * expose the app directly to the internet.
 */
export function getClientIp(headers: Headers | undefined | null): string {
  if (!headers) return "unknown";
  const trusted = process.env.TRUSTED_IP_HEADER?.toLowerCase();
  if (trusted) {
    const value = headers.get(trusted)?.split(",").pop()?.trim();
    if (value) return value;
  }
  const forwarded = headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  if (forwarded) return forwarded;
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** Integer from env with a default, ignoring invalid values. */
export function envLimit(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}
