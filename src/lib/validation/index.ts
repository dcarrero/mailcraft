import { z } from "zod";
import { BLOCK_DEFINITIONS } from "@/components/editor/visual/types";

/** Server-side input schemas for server actions (never trust the client). */

export const idSchema = z.string().min(1).max(64).regex(/^[A-Za-z0-9_-]+$/);

export const templateNameSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(100, "Name is too long (max 100 characters)");

const hexColor = z
  .string()
  .trim()
  .regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, "Invalid color (use #RRGGBB)");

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
  }, "Must be an http(s) URL");

/** Optional text field: "" means "clear it". */
function optional<T extends z.ZodTypeAny>(schema: T) {
  return z.union([z.literal(""), schema]).optional();
}

export const brandKitSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  primaryColor: optional(hexColor),
  secondaryColor: optional(hexColor),
  logoUrl: optional(httpUrl),
  fontFamily: optional(z.string().trim().max(200)),
  footerHtml: optional(z.string().max(20_000)),
});

export const brandKitUpdateSchema = brandKitSchema.partial();

const BLOCK_TYPES = BLOCK_DEFINITIONS.map((d) => d.type) as [string, ...string[]];

// Blocks are checked structurally here; the renderer never executes their
// content, so this is about shape and size, not about code injection.
const blockSchema: z.ZodType<unknown> = z.lazy(() =>
  z
    .object({
      id: z.string().min(1).max(64),
      type: z.enum(BLOCK_TYPES),
      blocks: z.array(blockSchema).max(100).optional(),
      columns: z
        .array(z.object({ width: z.string().max(20), blocks: z.array(blockSchema).max(100) }).loose())
        .max(6)
        .optional(),
    })
    .loose()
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
});

/** First validation message, for `{ error }` responses. */
export function firstError(error: z.ZodError): string {
  const issue = error.issues[0];
  const path = issue?.path.join(".");
  return issue ? (path ? `${path}: ${issue.message}` : issue.message) : "Invalid input";
}
