import { describe, it, expect } from "vitest";
import { reducer } from "../use-editor-state";
import { createDefaultBlock, type EmailBlock, type EmailDocument } from "../types";

function stateWith(blocks: EmailBlock[]) {
  const document: EmailDocument = {
    settings: { width: 600, backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif" },
    blocks,
  };
  return { document, selectedBlockId: null, past: [], future: [] };
}

describe("editor state", () => {
  it("creates a new block with the given overrides (brand colors)", () => {
    const state = stateWith([createDefaultBlock("text")]);
    const next = reducer(state, { type: "ADD_BLOCK", blockType: "button", overrides: { backgroundColor: "#123456" } as Partial<EmailBlock> });
    const added = next.document.blocks.at(-1)!;
    expect(added.type).toBe("button");
    expect((added as { backgroundColor: string }).backgroundColor).toBe("#123456");
    expect(next.selectedBlockId).toBe(added.id);
    // the block that already existed is untouched
    expect(next.document.blocks[0]).toBe(state.document.blocks[0]);
  });

  it("keeps the objects of blocks an update does not touch", () => {
    const a = createDefaultBlock("text");
    const b = createDefaultBlock("heading");
    const cols = createDefaultBlock("columns");
    const state = stateWith([a, b, cols]);
    const next = reducer(state, { type: "UPDATE_BLOCK", blockId: b.id, updates: { content: "New" } as Partial<EmailBlock> });
    expect(next.document.blocks[0]).toBe(a);
    expect(next.document.blocks[2]).toBe(cols);
    expect(next.document.blocks[1]).not.toBe(b);
    expect((next.document.blocks[1] as { content: string }).content).toBe("New");
  });
});

describe("columns", () => {
  it("imports a Column without width as auto and exports it without a width", async () => {
    const { parseJsxToDocument: jsxToDocument } = await import("../jsx-to-visual");
    const { documentToJsx } = await import("../visual-to-jsx");
    const doc = jsxToDocument(`<Html><Body><Row><Column style={{ width: 48 }}><Text>A</Text></Column><Column><Text>B</Text></Column></Row></Body></Html>`);
    const cols = doc?.blocks.find((b) => b.type === "columns") as { columns: { width: string }[] } | undefined;
    expect(cols?.columns.map((c) => c.width)).toEqual(["48px", "auto"]);
    const jsx = documentToJsx(doc!);
    expect(jsx).toContain("<Column style={{ width: '48px' }}>");
    expect(jsx).toMatch(/<Column>\n/);
  });

  it("drops column widths that are not a plain size", async () => {
    const { documentToJsx } = await import("../visual-to-jsx");
    const columns = createDefaultBlock("columns") as EmailBlock & { columns: { width: string; blocks: EmailBlock[] }[] };
    columns.columns[0].width = "10px' }} onClick={x} style={{ a: '";
    const jsx = documentToJsx(stateWith([columns]).document);
    expect(jsx).not.toContain("onClick");
  });
});
