import { describe, it, expect } from "vitest";
import { renderJsxSource, TemplateRenderError } from "../safe-jsx-renderer";
import { renderEmailDocument } from "../render-template";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import {
  BLOCK_DEFINITIONS,
  createDefaultBlock,
  type EmailBlock,
  type EmailDocument,
} from "@/components/editor/visual/types";

function doc(blocks: EmailBlock[], settings: Partial<EmailDocument["settings"]> = {}): EmailDocument {
  return {
    settings: { width: 600, backgroundColor: "#FAFAF8", fontFamily: "Arial, sans-serif", ...settings },
    blocks,
  };
}

async function expectRejected(code: string) {
  await expect(renderJsxSource(code)).rejects.toThrow(TemplateRenderError);
}

// ═══════════════════════════════════════════════════════
// The safe renderer must never execute template code
// ═══════════════════════════════════════════════════════

describe("safe renderer: code execution is impossible", () => {
  // PoC from the security audit: reached Function via a string key.
  it("rejects Function constructor via getOwnPropertyDescriptor", async () => {
    await expectRejected(
      `<Text>{Object.getOwnPropertyDescriptor(Object.getPrototypeOf(() => 1), "constructor").value("ret" + "urn process.version")()}</Text>`
    );
  });

  // PoC from the security audit: unauthenticated RCE through /api/compile.
  it("rejects process access inside a component", async () => {
    await expectRejected(
      `export default function E(){ return <Text>{process.version + ' ' + Object.keys(process.env).length}</Text>; }`
    );
  });

  it.each([
    `<Text>{require('fs')}</Text>`,
    `<Text>{globalThis.process}</Text>`,
    `<Text>{(() => 1)()}</Text>`,
    `<Text>{\`\${process.env.AUTH_SECRET}\`}</Text>`,
    `<Text>{a}</Text>`,
    `<Text>{"a" + "b"}</Text>`,
    `<Text>{[1,2].map(x => x)}</Text>`,
    `<Text style={{ color: process.env.X }}>x</Text>`,
    `<Text style={{ [k]: 1 }}>x</Text>`,
    `<Text style={{ ...evil }}>x</Text>`,
    `<Text style={{ __proto__: { polluted: 1 } }}>x</Text>`,
    `const x = 1;\n<Text>x</Text>`,
    `while (true) {}`,
    `export default function E(props){ return <Text>{props.x}</Text>; }`,
    `export default function E(){ fetch('https://evil.com'); return <Text>x</Text>; }`,
    `import fs from 'fs'; fs.readFileSync('/etc/passwd');`,
  ])("rejects %s", async (code) => {
    await expectRejected(code);
  });

  it("rejects spread attributes (audit PoC 2)", async () => {
    await expectRejected(
      `<div {...{dangerouslySetInnerHTML: {__html: "<script>alert(1)</script>"}}} />`
    );
  });

  it("rejects event handler attributes", async () => {
    await expectRejected(`<Button onClick="alert(1)">x</Button>`);
    await expectRejected(`<div ONMOUSEOVER="alert(1)">x</div>`);
  });

  it("rejects unknown elements and member expressions as tags", async () => {
    await expectRejected(`<script>alert(1)</script>`);
    await expectRejected(`<iframe src="https://evil.com" />`);
    await expectRejected(`<React.Fragment>x</React.Fragment>`);
    await expectRejected(`<Evil />`);
  });

  it("neutralises javascript: URLs", async () => {
    const html = await renderJsxSource(`<Link href="javascript:alert(1)">x</Link>`);
    expect(html).not.toContain("javascript:");
  });

  it("enforces size and depth limits", async () => {
    await expectRejected("<Text>" + "x".repeat(600_000) + "</Text>");
    await expectRejected("<div>".repeat(100) + "</div>".repeat(100));
  });
});

// ═══════════════════════════════════════════════════════
// Generated templates must keep rendering
// ═══════════════════════════════════════════════════════

describe("safe renderer: visual editor output", () => {
  it("renders a static template with entities and styles", async () => {
    const html = await renderJsxSource(`
      <Html>
        <Head />
        <Body style={{ backgroundColor: '#fff', margin: -1 }}>
          <Text style={{ fontSize: 16 }}>
            &ldquo;Hello
            World&rdquo;
          </Text>
        </Body>
      </Html>
    `);
    expect(html).toContain("<!DOCTYPE");
    expect(html).toContain("“Hello World”");
    expect(html).toContain("font-size:16px");
  });

  it("renders every block type with its default values", async () => {
    const blocks = BLOCK_DEFINITIONS.map((d) => createDefaultBlock(d.type));
    const { html, codeJsx } = await renderEmailDocument(doc(blocks, { previewText: "Preview" }));
    expect(codeJsx).toContain("export default function EmailTemplate");
    expect(html).toContain("Edit this text...");
    expect(html).toContain("Big Announcement");
    expect(html).toContain("Custom content"); // raw HTML block
  });

  it("matches documentToJsx output for nested layouts", async () => {
    const columns = createDefaultBlock("columns");
    if (columns.type !== "columns") throw new Error("unexpected");
    columns.columns[0].blocks.push(createDefaultBlock("text"));
    const d = doc([columns]);
    const html = await renderJsxSource(documentToJsx(d));
    expect(html).toContain("Edit this text...");
  });

  it("does not execute injected code in block content", async () => {
    const malicious = createDefaultBlock("text");
    if (malicious.type !== "text") throw new Error("unexpected");
    malicious.content = "{process.version}";
    // Shown as the literal text the user typed, never evaluated
    const { html } = await renderEmailDocument(doc([malicious]));
    expect(html).toContain("{process.version}");
    expect(html).not.toContain(process.version);

    const colour = createDefaultBlock("text");
    if (colour.type !== "text") throw new Error("unexpected");
    colour.color = "red', x: process.env.AUTH_SECRET, y: '";
    // Stays one string value: no new property is injected into the style
    const out = await renderEmailDocument(doc([colour]));
    expect(out.html).toContain("color:red&#x27;, x: process.env.AUTH_SECRET, y: &#x27;");
  });

  it("rejects documents without blocks", async () => {
    await expect(renderEmailDocument({} as EmailDocument)).rejects.toThrow(TemplateRenderError);
    await expect(renderEmailDocument(null as unknown as EmailDocument)).rejects.toThrow(TemplateRenderError);
  });
});
