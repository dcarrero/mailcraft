import { z } from "zod";
import { BLOCK_DEFINITIONS } from "@/components/editor/visual/types";
import { makeT, msg, type T, type TranslateVars } from "@/lib/i18n/translate";

/** Server-side input schemas for server actions (never trust the client). */

export const idSchema = z.string().min(1).max(64).regex(/^[A-Za-z0-9_-]+$/);

export const templateNameSchema = z
  .string()
  .trim()
  .min(1, msg("Name is required"))
  .max(100, msg("Name is too long (max 100 characters)"));

const hexColor = z
  .string()
  .trim()
  .regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, msg("Invalid color (use #RRGGBB)"));

const httpUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch {
      return false;
    }
  }, msg("Must be an http(s) URL"));

/** Optional text field: "" means "clear it". */
function optional<T extends z.ZodTypeAny>(schema: T) {
  return z.union([z.literal(""), schema]).optional();
}

export const brandKitSchema = z.object({
  name: z.string().trim().min(1, msg("Name is required")).max(100),
  primaryColor: optional(hexColor),
  secondaryColor: optional(hexColor),
  logoUrl: optional(httpUrl),
  fontFamily: optional(z.string().trim().max(200)),
  footerHtml: optional(z.string().max(20_000)),
});

export const brandKitUpdateSchema = brandKitSchema.partial();

const BLOCK_TYPES = BLOCK_DEFINITIONS.map((d) => d.type) as [string, ...string[]];

// Size limits per field. Markdown and code have super-linear parsing
// worst cases, so they get the tightest budget.
const TEXT_LIMITS: Record<string, number> = {
  html: 50_000,
  code: 20_000,
  content: 20_000,
};
const DEFAULT_TEXT_LIMIT = 5_000;
const MAX_ABS_NUMBER = 100_000;

/**
 * Every value inside a block (other than child blocks) must be a bounded
 * string, a finite number in range, a boolean, or a small array/object of
 * those. This keeps hostile numbers (e.g. a billion stars) and huge strings
 * away from the renderer.
 */
function checkBlockValue(
  value: unknown,
  key: string,
  path: (string | number)[],
  ctx: z.RefinementCtx,
  depth: number
): void {
  // Messages are English keys; `params` fills their {placeholders} (see firstError)
  const fail = (message: string, params?: TranslateVars) =>
    ctx.addIssue({ code: "custom", message, path, ...(params && { params }) });
  if (value === null || value === undefined || typeof value === "boolean") return;
  if (typeof value === "string") {
    const limit = TEXT_LIMITS[key] ?? DEFAULT_TEXT_LIMIT;
    if (value.length > limit) fail(msg("Too long (max {limit} characters)"), { limit });
    return;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value) || Math.abs(value) > MAX_ABS_NUMBER) fail(msg("Number out of range"));
    return;
  }
  if (depth > 4) return fail(msg("Value is nested too deeply"));
  if (Array.isArray(value)) {
    if (value.length > 100) return fail(msg("Too many items (max 100)"));
    value.forEach((v, i) => checkBlockValue(v, key, [...path, i], ctx, depth + 1));
    return;
  }
  if (typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.length > 50) return fail(msg("Too many properties"));
    for (const [k, v] of entries) checkBlockValue(v, k, [...path, k], ctx, depth + 1);
    return;
  }
  fail(msg("Invalid value"));
}

// Blocks are checked structurally here; the renderer never executes their
// content, so this is about shape and size, not about code injection.
const blockSchema: z.ZodType<unknown> = z.lazy(() =>
  z
    .object({
      id: z.string().min(1).max(64),
      type: z.enum(BLOCK_TYPES),
      maxStars: z.number().int().min(1).max(10).optional(),
      blocks: z.array(blockSchema).max(100).optional(),
      columns: z
        .array(z.object({ width: z.string().max(20), blocks: z.array(blockSchema).max(100) }).loose())
        .max(6)
        .optional(),
    })
    .loose()
    .superRefine((block, ctx) => {
      for (const [key, value] of Object.entries(block)) {
        if (key === "blocks" || key === "columns") continue;
        checkBlockValue(value, key, [key], ctx, 0);
      }
    })
);

export const emailDocumentSchema = z.object({
  settings: z
    .object({
      width: z.number().int().min(200).max(1200),
      backgroundColor: z.string().max(50),
      fontFamily: z.string().max(200),
      previewText: z.string().max(500).optional(),
    })
    .loose(),
  blocks: z.array(blockSchema).max(500),
}).superRefine((doc, ctx) => {
  if (JSON.stringify(doc).length > 500_000) {
    ctx.addIssue({ code: "custom", message: msg("Document is too large (max 500 KB)"), path: [] });
  }
});

const english = makeT(null);

/**
 * First validation message, for `{ error }` responses. Pass the request's
 * translator (`await getT()`) to get it in the visitor's language; the
 * messages are English keys marked with msg().
 */
export function firstError(error: z.ZodError, t: T = english): string {
  const issue = error.issues[0];
  if (!issue) return t("Invalid input");
  const params = "params" in issue ? (issue.params as TranslateVars | undefined) : undefined;
  const message = t(issue.message, params);
  const path = issue.path.join(".");
  return path ? `${path}: ${message}` : message;
}
