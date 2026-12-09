import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import es from "../messages/es";
import { pickLocale } from "../config";
import { translate } from "../translate";

// Every text marked with t("…") or msg("…") must have a Spanish entry with
// the same {placeholders}, and every Spanish entry must still be in use.

const ROOT = join(process.cwd(), "src");
const SKIP = [/__tests__/, /\/generated\//, /\/templates\/gallery\//, /\/i18n\/messages\//, /\/i18n\/translate\.ts$/];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !SKIP.some((r) => r.test(path)) ? [path] : [];
  });
}

const CALL = /\b(?:t|msg)\(\s*"((?:[^"\\]|\\.)*)"/g;
const used = new Map<string, string>();
for (const file of sourceFiles(ROOT)) {
  for (const m of readFileSync(file, "utf8").matchAll(CALL)) {
    used.set(JSON.parse(`"${m[1]}"`), file.replace(ROOT, "src"));
  }
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("Spanish translations", () => {
  it("finds the marked texts", () => {
    expect(used.size).toBeGreaterThan(5);
  });

  it("translates every marked text", () => {
    const missing = [...used].filter(([key]) => !(key in es)).map(([key, file]) => `${file}: ${key}`);
    expect(missing).toEqual([]);
  });

  it("keeps the same placeholders", () => {
    const wrong = Object.entries(es).filter(([key, value]) => placeholders(key).join() !== placeholders(value).join());
    expect(wrong).toEqual([]);
  });

  it("has no unused entries", () => {
    expect(Object.keys(es).filter((key) => !used.has(key))).toEqual([]);
  });
});

describe("locale selection", () => {
  it("prefers the saved choice, then the browser languages", () => {
    expect(pickLocale("es", "en-US")).toBe("es");
    expect(pickLocale(undefined, "es-ES,es;q=0.9,en;q=0.8")).toBe("es");
    expect(pickLocale(undefined, "fr-FR,fr;q=0.9,es;q=0.5,en;q=0.8")).toBe("en");
    expect(pickLocale("de", "de-DE")).toBe("en");
    expect(pickLocale(undefined, null)).toBe("en");
  });

  it("fills placeholders and falls back to English", () => {
    expect(translate(es, "Not translated yet")).toBe("Not translated yet");
    expect(translate(null, "Updated {date}", { date: "today" })).toBe("Updated today");
  });
});
