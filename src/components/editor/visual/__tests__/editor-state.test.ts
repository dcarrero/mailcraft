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
