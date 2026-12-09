import React from "react";
import { transform } from "sucrase";
import { SCOPE_PARAM_NAMES, SCOPE_PARAM_VALUES } from "@/lib/rendering/component-scope";
import type { EmailBlock, EmailDocument } from "./types";

/**
 * Parse JSX code into an EmailDocument with blocks.
 * Best-effort: extracts what it can, ignores what it can't.
 */
export function parseJsxToDocument(code: string): EmailDocument | null {
  try {
    let element = executeTemplate(code);
    if (!element) return null;

    // If the element is a component (function), call it to expand
    if (typeof element.type === "function") {
      try {
        const expanded = (element.type as (props: Record<string, unknown>) => React.ReactElement)(element.props as Record<string, unknown>);
        if (React.isValidElement(expanded)) element = expanded;
      } catch { /* keep original */ }
    }

    const blocks = extractBlocks(element);

    return {
      settings: {
        width: 600,
        backgroundColor: "#FAFAF8",
        fontFamily: "Arial, sans-serif",
      },
      blocks,
    };
  } catch {
    return null;
  }
}

export function debugParseElement(code: string): string {
  try {
    const el = executeTemplate(code);
    if (!el) return "executeTemplate returned null";

    const info: string[] = [];
    function walk(e: unknown, depth: number) {
      if (!React.isValidElement(e)) return;
      const typeName = getTypeName(e);
      const typeOf = typeof e.type;
      const typeStr = typeOf === "object" ? `object:${(e.type as {$$typeof?: symbol})?.$$typeof?.toString()}` : typeOf;
      info.push(`${"  ".repeat(depth)}${typeName} (${typeStr})`);
      const p = e.props as Record<string, unknown>;
      if (p.children) {
        if (Array.isArray(p.children)) {
          for (const c of p.children) walk(c, depth + 1);
        } else {
          walk(p.children, depth + 1);
        }
      }
    }
    walk(el, 0);
    return info.slice(0, 30).join("\n");
  } catch (err) {
    return `debug error: ${err instanceof Error ? err.message : String(err)}`;
  }
}

function executeTemplate(code: string): React.ReactElement | null {
  try {
    // Strip imports
    const lines = code.split("\n");
    const cleaned: string[] = [];
    let exportedName: string | null = null;
    let inImport = false;
    let inMetadata = false;
    let metadataBraces = 0;

    for (const line of lines) {
      const t = line.trimStart();

      if (t.startsWith("import ") || t.startsWith("import{")) {
        inImport = !t.includes(";");
        continue;
      }
      if (inImport) {
        if (t.includes(";") || t.includes("from ")) inImport = false;
        continue;
      }
      if (inMetadata) {
        for (const ch of t) {
          if (ch === "{") metadataBraces++;
          if (ch === "}") metadataBraces--;
        }
        if (metadataBraces <= 0) inMetadata = false;
        continue;
      }
      if (t.startsWith("export const metadata") || t.startsWith("const metadata")) {
        inMetadata = true;
        metadataBraces = 0;
        for (const ch of t) {
          if (ch === "{") metadataBraces++;
          if (ch === "}") metadataBraces--;
        }
        if (metadataBraces <= 0) inMetadata = false;
        continue;
      }

      const exportMatch = t.match(/^export\s+default\s+(\w+)\s*;?\s*$/);
      if (exportMatch) {
        exportedName = exportMatch[1];
        continue;
      }
      if (t.startsWith("export default function")) {
        cleaned.push(line.replace("export default ", ""));
        const fnName = t.match(/function\s+(\w+)/);
        if (fnName) exportedName = fnName[1];
        continue;
      }
      if (t.startsWith("export default ")) {
        cleaned.push(line.replace("export default ", "const _default = "));
        exportedName = "_default";
        continue;
      }
      if (t.startsWith("export ")) {
        cleaned.push(line.replace("export ", ""));
        continue;
      }
      cleaned.push(line);
    }

    const strippedCode = cleaned.join("\n");

    const result = transform(strippedCode, {
      transforms: ["typescript", "jsx"],
      jsxRuntime: "classic",
      production: true,
    });

    if (!exportedName) {
      const fnMatch = strippedCode.match(/(?:function|const)\s+(\w+)/);
      if (fnMatch) exportedName = fnMatch[1];
    }

    const callCode = exportedName
      ? `${result.code}\nreturn React.createElement(${exportedName});`
      : `return (\n${result.code}\n);`;

    const factory = new Function("React", ...SCOPE_PARAM_NAMES, callCode);
    const element = factory(React, ...SCOPE_PARAM_VALUES);

    if (!React.isValidElement(element)) return null;
    return element;
  } catch {
    return null;
  }
}

function extractBlocks(element: React.ReactElement): EmailBlock[] {
  const blocks: EmailBlock[] = [];

  // Walk through the element tree to find email content
  walkElement(element, blocks);

  return blocks;
}

function walkElement(el: React.ReactElement, blocks: EmailBlock[]): void {
  if (!el || !el.props) return;
  const props = el.props as Record<string, unknown>;

  const typeName = getTypeName(el);

  // Skip wrapper elements, recurse into children
  if (["Html", "Head", "Body", "Container", "html", "head", "body"].includes(typeName)) {
    walkChildren(props.children, blocks);
    return;
  }

  // Try to convert this element to a block
  const block = elementToBlock(el);
  if (block) {
    blocks.push(block);
    return;
  }

  // If we can't convert, recurse into children
  walkChildren(props.children, blocks);
}

function walkChildren(children: unknown, blocks: EmailBlock[]): void {
  if (!children) return;
  if (Array.isArray(children)) {
    for (const child of children) {
      if (React.isValidElement(child)) {
        walkElement(child, blocks);
      }
    }
  } else if (React.isValidElement(children)) {
    walkElement(children, blocks);
  }
}

function elementToBlock(el: React.ReactElement): EmailBlock | null {
  const typeName = getTypeName(el);
  const props = el.props as Record<string, unknown>;
  const style = (props.style as Record<string, unknown>) ?? {};
  const id = crypto.randomUUID().slice(0, 8);

  switch (typeName) {
    case "Text": {
      const text = extractText(props.children);
      if (!text) return null;
      const fontSize = parseNum(style.fontSize) ?? 16;
      return {
        id,
        type: "text",
        content: text,
        fontSize,
        color: (style.color as string) ?? "#4B4B4B",
        fontWeight: (style.fontWeight as string) ?? "normal",
        lineHeight: normalizeLineHeight(style.lineHeight, fontSize),
        styles: {
          padding: style.padding as string,
          textAlign: style.textAlign as "left" | "center" | "right",
        },
      };
    }

    case "Heading": {
      const text = extractText(props.children);
      const as = (props.as as string) ?? "h2";
      const level = as === "h1" ? 1 : as === "h3" ? 3 : 2;
      return {
        id,
        type: "heading",
        content: text || "Heading",
        level: level as 1 | 2 | 3,
        color: (style.color as string) ?? "#1A1A1A",
        styles: {
          textAlign: style.textAlign as "left" | "center" | "right",
        },
      };
    }

    case "Button": {
      const text = extractText(props.children);
      return {
        id,
        type: "button",
        text: text || "Button",
        href: (props.href as string) ?? "#",
        backgroundColor: (style.backgroundColor as string) ?? "#B8401F",
        color: (style.color as string) ?? "#FFFFFF",
        borderRadius: parseNum(style.borderRadius) ?? 6,
        fontSize: parseNum(style.fontSize) ?? 14,
        styles: {
          textAlign: style.textAlign as "left" | "center" | "right",
        },
      };
    }

    case "Img": {
      return {
        id,
        type: "image",
        src: (props.src as string) ?? "",
        alt: (props.alt as string) ?? "Image",
        width: parseNum(props.width),
        height: parseNum(props.height),
        href: props.href as string | undefined,
      };
    }

    case "Hr": {
      return {
        id,
        type: "divider",
        color: (style.borderColor as string) ?? "#E5E5E3",
        thickness: parseNum(style.borderWidth) ?? 1,
      };
    }

    case "Preview":
      return null; // Skip preview text

    case "Section": {
      // Check if this section looks like a header, footer, or spacer
      const children = React.Children.toArray(props.children as React.ReactNode);

      // Spacer: empty section with height
      if (children.length === 0 && style.height) {
        return {
          id,
          type: "spacer",
          height: parseNum(style.height) ?? 24,
        };
      }

      // Recurse into section — don't create a block for the section itself
      return null;
    }

    case "Row": {
      // Convert Row/Column to ColumnsBlock
      const columns: { width: string; blocks: EmailBlock[] }[] = [];
      const children = React.Children.toArray(props.children as React.ReactNode);
      for (const child of children) {
        if (React.isValidElement(child) && getTypeName(child) === "Column") {
          const colProps = child.props as Record<string, unknown>;
          const colStyle = (colProps.style as Record<string, unknown>) ?? {};
          const colBlocks: EmailBlock[] = [];
          walkChildren(colProps.children, colBlocks);
          columns.push({
            // No width: the column takes the space the others leave
            width: typeof colStyle.width === "number" ? `${colStyle.width}px`
              : typeof colStyle.width === "string" ? colStyle.width : "auto",
            blocks: colBlocks,
          });
        }
      }
      if (columns.length > 0) {
        return { id, type: "columns", columns };
      }
      return null;
    }

    default:
      return null;
  }
}

function getTypeName(el: React.ReactElement): string {
  if (typeof el.type === "string") return el.type;
  if (typeof el.type === "function") return el.type.name || "Unknown";
  if (typeof el.type === "object" && el.type !== null) {
    const t = el.type as { displayName?: string; name?: string };
    return t.displayName || t.name || "Unknown";
  }
  return "Unknown";
}

function extractText(children: unknown): string {
  if (typeof children === "string") return children.trim();
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children
      .map((c) => {
        if (typeof c === "string") return c;
        if (typeof c === "number") return String(c);
        if (React.isValidElement(c)) {
          const p = c.props as Record<string, unknown>;
          return extractText(p.children);
        }
        return "";
      })
      .join("")
      .trim();
  }
  if (React.isValidElement(children)) {
    const p = children.props as Record<string, unknown>;
    return extractText(p.children);
  }
  return "";
}

function normalizeLineHeight(val: unknown, fontSize: number): number {
  const n = parseNum(val);
  if (n === undefined) return 1.6;
  // If > 4, it's likely pixels (e.g. "26px") — convert to ratio
  if (n > 4) return Math.round((n / fontSize) * 10) / 10;
  return n;
}

function parseNum(val: unknown): number | undefined {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const n = parseFloat(val);
    return isNaN(n) ? undefined : n;
  }
  return undefined;
}
