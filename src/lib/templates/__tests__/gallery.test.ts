import { describe, it, expect } from "vitest";
import { render } from "@react-email/render";
import React from "react";
import { getAllGalleryTemplates, getGalleryTemplateBySlug } from "../loader";
import { renderEmailDocument } from "@/lib/rendering/render-template";
import { renderJsxSource } from "@/lib/rendering/safe-jsx-renderer";
import { documentToJsx } from "@/components/editor/visual/visual-to-jsx";
import { emailDocumentSchema } from "@/lib/validation";

// Every gallery template must work along the whole path a user takes:
// gallery page -> clone into the visual editor -> save -> export.

const templates = await getAllGalleryTemplates();

describe("gallery templates", () => {
  it("has the expected number of templates", () => {
    expect(templates.length).toBe(27);
  });

  for (const meta of templates) {
    it(`${meta.slug}: renders, clones and exports`, async () => {
      const t = await getGalleryTemplateBySlug(meta.slug);
      expect(t).not.toBeNull();

      // Gallery page: the original React component
      const original = await render(React.createElement(t!.component));
      expect(original.length).toBeGreaterThan(500);

      // Clone: source parsed into a visual document the editor can save
      expect(t!.visualJson, "source could not be parsed into blocks").not.toBeNull();
      const doc = t!.visualJson!;
      expect(doc.blocks.length).toBeGreaterThan(0);
      expect(emailDocumentSchema.safeParse(doc).success).toBe(true);

      // Save / export: rendered on the server by the safe interpreter
      const { html } = await renderEmailDocument(doc);
      expect(html).toMatch(/<html/i);
      expect(await renderJsxSource(documentToJsx(doc))).toMatch(/<html/i);
    });
  }
});
