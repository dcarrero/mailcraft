import { describe, it, expect } from "vitest";
import { renderEmailDocument } from "../render-template";
import { createDefaultBlock, type EmailBlock, type BlockType } from "@/components/editor/visual/types";

// Text a user types must come out exactly as typed, whatever characters it has.

async function htmlFor(type: BlockType, patch: Record<string, unknown>) {
  const block = { ...createDefaultBlock(type), ...patch } as EmailBlock;
  const { html } = await renderEmailDocument({
    settings: { width: 600, backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif" },
    blocks: [block],
  });
  return html;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

describe("special characters in user text", () => {
  const texts = [
    "Hi {first_name}, 50% off!",
    "Hi {{first_name}}",
    "Price < 10 and a > b",
    "Buy } now {",
    "Tom & Jerry &amp; friends",
    'Say "hello", it\'s fine',
    "C:\\path\\file and a `tick` and ${x}",
  ];

  for (const text of texts) {
    it(`text block: ${text}`, async () => {
      expect(await htmlFor("text", { content: text })).toContain(escapeHtml(text));
    });
    it(`button label: ${text}`, async () => {
      expect(await htmlFor("button", { text })).toContain(escapeHtml(text));
    });
  }

  it("keeps quotes and ampersands in URLs", async () => {
    const html = await htmlFor("button", { href: 'https://example.com/?a=1&b="2"', text: "Go" });
    expect(html).toContain('href="https://example.com/?a=1&amp;b=&quot;2&quot;"');
  });

  it("keeps quotes and backslashes in style values", async () => {
    const html = await htmlFor("text", { content: "x", fontFamily: "'Open Sans', Arial" });
    expect(html).toContain("font-family:&#x27;Open Sans&#x27;, Arial");
  });

  it("keeps raw HTML with backticks, backslashes and ${} intact", async () => {
    const raw = "<p data-x=\"a\\`b\">${notAVariable} \\n</p>";
    // The HTML formatter adds line breaks between tags and text
    const html = (await htmlFor("rawhtml", { html: raw })).replace(/\s+/g, " ");
    expect(html).toContain('<p data-x="a\\`b">');
    expect(html).toContain("${notAVariable} \\n");
  });

  it("keeps code blocks intact", async () => {
    const code = "const s = `a ${b}`; // \\ done";
    const html = await htmlFor("codeblock", { code, language: "javascript" });
    // CodeBlock splits the code into highlighted spans
    const text = html
      .replace(/<[^>]+>/g, "")
      .replace(/[\s\u200b\u200d]+/g, "")
      .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    expect(text).toContain("`a${b}`");
    expect(text).toContain("//\\done");
  });
});
