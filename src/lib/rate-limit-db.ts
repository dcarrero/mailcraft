/**
 * Persistent rate limiting backed by PostgreSQL (RateLimitEvent table).
 *
 * Use it for limits that must survive restarts and be shared by every
 * process: anything that costs money or reputation, like sending email.
 * For cheap per-minute throttling, the in-memory `rateLimit` is enough.
 */

import { prisma } from "@/lib/db";

export interface RateLimitRule {
  key: string;
  max: number;
  windowMs: number;
}

const RETENTION_MS = 2 * 24 * 60 * 60 * 1000;
const MAX_WINDOW_MS = 24 * 60 * 60 * 1000;

/**
 * Check every rule and, only if none is exceeded, record one event for each.
 * A blocked attempt does not consume quota.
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
    const count = await prisma.rateLimitEvent.count({
      where: { key: rule.key, createdAt: { gte: new Date(now - rule.windowMs) } },
    });
    if (count >= rule.max) return rule;
  }

  // Each rule key gets one event, even if the same key appears twice
  const keys = [...new Set(rules.map((r) => r.key))];
  await prisma.rateLimitEvent.createMany({ data: keys.map((key) => ({ key })) });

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
 * the client controls it. Behind nginx the proxy sets X-Real-IP and
 * appends the real address at the end of X-Forwarded-For. If the site sits
 * behind Cloudflare, set TRUSTED_IP_HEADER=cf-connecting-ip.
 */
export function getClientIp(headers: Headers | undefined | null): string {
  if (!headers) return "unknown";
  const trusted = process.env.TRUSTED_IP_HEADER?.toLowerCase();
  if (trusted) {
    const value = headers.get(trusted)?.split(",").pop()?.trim();
    if (value) return value;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  return forwarded || "unknown";
}

/** Integer from env with a default, ignoring invalid values. */
export function envLimit(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}
