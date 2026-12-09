import { describe, it, expect, vi, beforeEach } from "vitest";

// In-memory stand-in for the RateLimitEvent table
const events: { key: string; createdAt: Date }[] = [];

const locked: string[][] = [];

vi.mock("@/lib/db", () => {
  // Async gaps make concurrent calls interleave, like a real database
  const tick = () => new Promise((r) => setTimeout(r, 1));
  const rateLimitEvent = {
    count: async ({ where }: { where: { key: string; createdAt: { gte: Date } } }) => {
      await tick();
      return events.filter((e) => e.key === where.key && e.createdAt >= where.createdAt.gte).length;
    },
    createMany: async ({ data }: { data: { key: string }[] }) => {
      await tick();
      for (const d of data) events.push({ key: d.key, createdAt: new Date() });
      return { count: data.length };
    },
    deleteMany: async () => ({ count: 0 }),
  };
  // Advisory locks stand-in: transactions run one at a time
  let queue: Promise<unknown> = Promise.resolve();
  return {
    prisma: {
      rateLimitEvent,
      $transaction: (fn: (tx: unknown) => Promise<unknown>) => {
        const keys: string[] = [];
        const tx = {
          rateLimitEvent,
          $executeRaw: async (_s: TemplateStringsArray, key: string) => {
            keys.push(key);
            return 1;
          },
        };
        const run = queue.then(() => fn(tx)).finally(() => locked.push(keys));
        queue = run.catch(() => {});
        return run;
      },
    },
  };
});

const { consumeRateLimits, getClientIp, envLimit } = await import("../rate-limit-db");

const MIN = 60_000;

describe("consumeRateLimits", () => {
  beforeEach(() => {
    events.length = 0;
  });

  it("allows up to max and then blocks", async () => {
    const rules = [{ key: "magic:email:a@b.c", max: 3, windowMs: 15 * MIN }];
    expect(await consumeRateLimits(rules)).toBeNull();
    expect(await consumeRateLimits(rules)).toBeNull();
    expect(await consumeRateLimits(rules)).toBeNull();
    expect(await consumeRateLimits(rules)).toEqual(rules[0]);
  });

  it("does not consume quota when blocked", async () => {
    const ip = { key: "magic:ip:1.1.1.1", max: 1, windowMs: MIN };
    const global = { key: "magic:global", max: 100, windowMs: MIN };
    expect(await consumeRateLimits([ip, global])).toBeNull();
    expect(await consumeRateLimits([ip, global])).toEqual(ip);
    expect(events.filter((e) => e.key === "magic:global")).toHaveLength(1);
  });

  it("records one event per key even with several windows", async () => {
    const key = "magic:email:x@y.z";
    await consumeRateLimits([
      { key, max: 3, windowMs: 15 * MIN },
      { key, max: 10, windowMs: 24 * 60 * MIN },
    ]);
    expect(events.filter((e) => e.key === key)).toHaveLength(1);
  });

  it("cannot be bypassed with concurrent requests", async () => {
    const rule = { key: "magic:email:burst@x.y", max: 3, windowMs: 15 * MIN };
    const results = await Promise.all(Array.from({ length: 30 }, () => consumeRateLimits([rule])));
    expect(results.filter((r) => r === null)).toHaveLength(3);
    expect(events.filter((e) => e.key === rule.key)).toHaveLength(3);
  });

  it("locks every key, sorted", async () => {
    locked.length = 0;
    await consumeRateLimits([
      { key: "magic:ip:1", max: 5, windowMs: MIN },
      { key: "magic:email:a", max: 5, windowMs: MIN },
    ]);
    expect(locked[0]).toEqual(["rl:magic:email:a", "rl:magic:ip:1"]);
  });

  it("enforces the global cap across different emails and IPs", async () => {
    const global = { key: "magic:global", max: 2, windowMs: MIN };
    expect(await consumeRateLimits([{ key: "magic:email:1", max: 3, windowMs: MIN }, global])).toBeNull();
    expect(await consumeRateLimits([{ key: "magic:email:2", max: 3, windowMs: MIN }, global])).toBeNull();
    expect(await consumeRateLimits([{ key: "magic:email:3", max: 3, windowMs: MIN }, global])).toEqual(global);
  });

  it("rejects windows longer than the retention period", async () => {
    await expect(
      consumeRateLimits([{ key: "k", max: 1, windowMs: 3 * 24 * 60 * MIN }])
    ).rejects.toThrow();
  });
});

describe("getClientIp", () => {
  it("prefers the proxy-appended X-Forwarded-For entry over X-Real-IP", () => {
    expect(getClientIp(new Headers({ "x-real-ip": "9.9.9.9", "x-forwarded-for": "1.1.1.1" }))).toBe("1.1.1.1");
  });

  it("falls back to X-Real-IP", () => {
    expect(getClientIp(new Headers({ "x-real-ip": "9.9.9.9" }))).toBe("9.9.9.9");
  });

  it("uses the proxy-appended (last) X-Forwarded-For entry, not the spoofable first one", () => {
    expect(getClientIp(new Headers({ "x-forwarded-for": "6.6.6.6, 2.2.2.2" }))).toBe("2.2.2.2");
  });

  it("falls back to unknown", () => {
    expect(getClientIp(new Headers())).toBe("unknown");
    expect(getClientIp(undefined)).toBe("unknown");
  });
});

describe("envLimit", () => {
  it("parses positive integers and ignores invalid values", () => {
    process.env.TEST_LIMIT_X = "25";
    expect(envLimit("TEST_LIMIT_X", 80)).toBe(25);
    process.env.TEST_LIMIT_X = "abc";
    expect(envLimit("TEST_LIMIT_X", 80)).toBe(80);
    process.env.TEST_LIMIT_X = "-1";
    expect(envLimit("TEST_LIMIT_X", 80)).toBe(80);
  });
});
