import { describe, it, expect } from "vitest";
import { renderJsxSource, formatHtml, TemplateLimitError, TemplateRenderError } from "../safe-jsx-renderer";
import { renderEmailDocument } from "../render-template";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { generatePlainText } from "@/lib/export/html-export";
import { emailDocumentSchema } from "@/lib/validation";
import type { EmailDocument } from "@/components/editor/visual/types";

// Denial-of-service cases found in the 0.9.0 audit. Each one used to crash
// the process or block it for seconds to hours.

const settings = { width: 600, backgroundColor: "#fff", fontFamily: "Arial" };
const doc = (blocks: unknown[]) => ({ settings, blocks }) as unknown as EmailDocument;

describe("denial of service", () => {
  it("rejects a rating block with a billion stars (crashed the process)", async () => {
    const bad = doc([{ id: "1", type: "rating", value: 1, maxStars: 1_000_000_000 }]);
    await expect(renderEmailDocument(bad)).rejects.toThrow(TemplateRenderError);
    const asString = doc([{ id: "1", type: "rating", value: 1, maxStars: "1e9" }]);
    await expect(renderEmailDocument(asString)).rejects.toThrow(TemplateRenderError);
  });

  it("clamps stars when generating JSX, even without validation", () => {
    const jsx = documentToJsx(doc([{ id: "1", type: "rating", value: 2, maxStars: 1e9 }]));
    expect(jsx).toContain("★★☆☆☆☆☆☆☆☆");
    expect(jsx).not.toContain("☆☆☆☆☆☆☆☆☆☆☆");
  });

  it("rejects oversized fields and non-finite numbers", () => {
    const tooLongCode = [{ id: "1", type: "codeblock", code: "a".repeat(20_001) }];
    const hugeNumber = [{ id: "1", type: "spacer", height: 1e12 }];
    const nested = [{ id: "1", type: "social", links: [{ url: "x".repeat(6_000) }] }];
    for (const blocks of [tooLongCode, hugeNumber, nested]) {
      expect(emailDocumentSchema.safeParse({ settings, blocks }).success).toBe(false);
    }
  });

  it("stops a pathological code block under the time limit", async () => {
    const started = Date.now();
    const bad = doc([{ id: "1", type: "codeblock", code: "/" + "a".repeat(19_000), language: "javascript" }]);
    await renderEmailDocument(bad).catch((e) => expect(e).toBeInstanceOf(TemplateLimitError));
    expect(Date.now() - started).toBeLessThan(5_000);
  });

  it("stops pathological markdown under the time limit", async () => {
    const started = Date.now();
    const bad = doc([{ id: "1", type: "markdown", content: "[a](".repeat(4_000) }]);
    await expect(renderEmailDocument(bad)).rejects.toThrow(TemplateLimitError);
    expect(Date.now() - started).toBeLessThan(5_000);
  });

  it("only allows heading tags in `as`", async () => {
    await expect(renderJsxSource(`<Heading as="script">x</Heading>`)).rejects.toThrow(TemplateRenderError);
    await expect(renderJsxSource(`<Heading as="iframe">x</Heading>`)).rejects.toThrow(TemplateRenderError);
    await expect(renderJsxSource(`<Heading as="h2">x</Heading>`)).resolves.toContain("<h2");
  });

  it("rejects font values that could close the style tag", async () => {
    await expect(
      renderJsxSource(`<Html><Head><Font fontFamily="x</style><script>" fallbackFontFamily="Arial" /></Head></Html>`)
    ).rejects.toThrow(TemplateRenderError);
  });

  it.each([
    ["comments", "<!--".repeat(100_000)],
    ["unclosed headings", "<h1>".repeat(90_000)],
    ["unmatched closers", "<a>".repeat(50_000) + "</h1>".repeat(50_000)],
    ["style without end", "<style>".repeat(60_000)],
  ])("plain text conversion stays linear: %s", (_, input) => {
    const started = Date.now();
    generatePlainText(input);
    expect(Date.now() - started).toBeLessThan(500);
  });

  it("formatHtml stays linear with stray '<'", () => {
    const started = Date.now();
    const out = formatHtml("<p>" + "<".repeat(200_000) + "</p>");
    expect(Date.now() - started).toBeLessThan(500);
    expect(out.startsWith("<p>")).toBe(true);
  });

  it("plain text keeps headings, buttons, links and lists", () => {
    const text = generatePlainText(
      `<html><head><style>a{}</style></head><body><h1>Hi &amp; bye</h1><a href="https://x.com" class="button">Go</a><a href="https://y.com">Y</a><ul><li>One</li></ul></body></html>`
    );
    expect(text).toContain("HI & BYE");
    expect(text).toContain("[ Go ] → https://x.com");
    expect(text).toContain("Y (https://y.com)");
    expect(text).toContain("- One");
    expect(text).not.toContain("a{}");
  });
});
