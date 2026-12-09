import { describe, it, expect } from "vitest";
import { brandKitSchema, emailDocumentSchema, idSchema, templateNameSchema } from "../validation";
import { BLOCK_DEFINITIONS, createDefaultBlock } from "@/components/editor/visual/types";

const settings = { width: 600, backgroundColor: "#fff", fontFamily: "Arial" };

describe("emailDocumentSchema", () => {
  it("accepts every default block, including nested layouts", () => {
    const blocks = BLOCK_DEFINITIONS.map((d) => createDefaultBlock(d.type));
    const columns = blocks.find((b) => b.type === "columns");
    if (columns?.type === "columns") columns.columns[0].blocks.push(createDefaultBlock("text"));
    expect(emailDocumentSchema.safeParse({ settings, blocks }).success).toBe(true);
  });

  it("keeps unknown block fields (passthrough)", () => {
    const r = emailDocumentSchema.safeParse({ settings, blocks: [{ id: "a", type: "text", content: "hi" }] });
    expect(r.success && (r.data.blocks[0] as { content: string }).content).toBe("hi");
  });

  it.each([
    [{ settings, blocks: [{ id: "a", type: "script" }] }],
    [{ settings, blocks: "nope" }],
    [{ settings: { ...settings, width: 1e9 }, blocks: [] }],
    [{ settings, blocks: Array.from({ length: 501 }, (_, i) => ({ id: `b${i}`, type: "text" })) }],
    [{ blocks: [] }],
  ])("rejects invalid documents %#", (doc) => {
    expect(emailDocumentSchema.safeParse(doc).success).toBe(false);
  });
});

describe("brandKitSchema", () => {
  it("accepts a valid kit and empty optional fields", () => {
    expect(brandKitSchema.safeParse({ name: "Acme", primaryColor: "#E85D3A", logoUrl: "https://x.com/l.png", footerHtml: "" }).success).toBe(true);
  });

  it.each([
    { name: "" },
    { name: "A", primaryColor: "red; background:url(x)" },
    { name: "A", logoUrl: "javascript:alert(1)" },
    { name: "A", footerHtml: "x".repeat(20_001) },
    { name: "x".repeat(101) },
  ])("rejects %o", (kit) => {
    expect(brandKitSchema.safeParse(kit).success).toBe(false);
  });
});

describe("ids and names", () => {
  it("validates ids", () => {
    expect(idSchema.safeParse("cm1abc_DEF-9").success).toBe(true);
    expect(idSchema.safeParse("../../etc").success).toBe(false);
    expect(idSchema.safeParse({ not: "a string" }).success).toBe(false);
  });

  it("trims and bounds template names", () => {
    expect(templateNameSchema.parse("  Hello  ")).toBe("Hello");
    expect(templateNameSchema.safeParse("   ").success).toBe(false);
  });
});
