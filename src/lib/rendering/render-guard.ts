/**
 * Per-user circuit breaker for expensive renders. A user whose documents
 * keep hitting the render time limit is blocked for a while, so a crafted
 * document cannot keep the CPU busy one timeout after another.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SLOW_RENDERS = 3;
const slow = new Map<string, number[]>();

function recent(userId: string): number[] {
  const now = Date.now();
  const list = (slow.get(userId) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length) slow.set(userId, list);
  else slow.delete(userId);
  return list;
}

export function isRenderBlocked(userId: string): boolean {
  return recent(userId).length >= MAX_SLOW_RENDERS;
}

export function recordSlowRender(userId: string): void {
  slow.set(userId, [...recent(userId), Date.now()]);
}
