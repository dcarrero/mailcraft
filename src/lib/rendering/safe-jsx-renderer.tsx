/**
 * Safe server-side renderer for email templates.
 *
 * SECURITY: this module NEVER executes the template source. No `eval`,
 * no `new Function`, no `vm`. The JSX is parsed with @babel/parser and the
 * resulting AST is *interpreted*: only JSX elements, literal values and
 * plain object literals are understood. Anything else (calls, identifiers,
 * member access, template expressions, spreads, functions...) is rejected.
 *
 * This is enough for the JSX produced by `documentToJsx` (visual editor),
 * which only ever contains static markup and literal props.
 */

import React from "react";
import { parse } from "@babel/parser";
import type * as t from "@babel/types";
import { render } from "@react-email/render";
import {
  Body, Button, CodeBlock, Column, Container, Font, Head, Heading, Hr, Html,
  Img, Link, Markdown, Preview, Row, Section, Text, dracula,
} from "@react-email/components";

export class TemplateRenderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TemplateRenderError";
  }
}

export const MAX_SOURCE_SIZE = 500_000;
const MAX_ELEMENTS = 5_000;
const MAX_DEPTH = 64;

// CodeBlock requires a theme; default to one so generated code renders.
function SafeCodeBlock(props: Record<string, unknown>) {
  return React.createElement(CodeBlock as unknown as React.ComponentType<Record<string, unknown>>, {
    theme: dracula,
    language: "javascript",
    ...props,
  });
}

const COMPONENTS: Record<string, React.ElementType> = {
  Body, Button, CodeBlock: SafeCodeBlock, Column, Container, Font, Head,
  Heading, Hr, Html, Img, Link, Markdown, Preview, Row, Section, Text,
};

const HTML_ELEMENTS = new Set([
  "a", "b", "blockquote", "br", "center", "code", "div", "em", "h1", "h2",
  "h3", "h4", "h5", "h6", "hr", "i", "img", "li", "ol", "p", "pre", "s",
  "small", "span", "strong", "sub", "sup", "table", "tbody", "td", "tfoot",
  "th", "thead", "tr", "u", "ul",
]);

const PROP_NAME = /^[a-zA-Z][a-zA-Z0-9-]*$/;
const URL_PROPS = new Set(["href", "src"]);
const DANGEROUS_URL = /^\s*(javascript|vbscript|data\s*:\s*text\/html)/i;

type Literal = string | number | boolean | null | { [k: string]: Literal };

interface Ctx {
  elements: number;
}

/** Render JSX source (as produced by the visual editor) to HTML. */
export async function renderJsxSource(source: string): Promise<string> {
  const element = jsxSourceToElement(source);
  const html = await render(element);
  return formatHtml(html);
}

/** Parse + interpret JSX source into a React element without executing it. */
export function jsxSourceToElement(source: string): React.ReactElement {
  if (typeof source !== "string" || source.length === 0) {
    throw new TemplateRenderError("No template source provided");
  }
  if (source.length > MAX_SOURCE_SIZE) {
    throw new TemplateRenderError("Template source is too large");
  }

  let ast: t.File;
  try {
    ast = parse(source, { sourceType: "module", plugins: ["jsx"] });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "parse error";
    throw new TemplateRenderError(`Invalid template syntax: ${msg}`);
  }

  const root = findRootJsx(ast.program);
  const ctx: Ctx = { elements: 0 };
  const node = interpretElement(root, ctx, 0);
  if (!React.isValidElement(node)) {
    throw new TemplateRenderError("Template did not produce an element");
  }
  return node;
}

// ─── Root discovery ────────────────────────────────

const UNSUPPORTED =
  "Only static templates are supported (no logic, variables or function calls)";

function findRootJsx(program: t.Program): t.JSXElement | t.JSXFragment {
  let root: t.JSXElement | t.JSXFragment | null = null;

  for (const stmt of program.body) {
    if (stmt.type === "ImportDeclaration") continue; // never executed

    let candidate: t.Node | null = null;
    if (stmt.type === "ExportDefaultDeclaration") {
      candidate = jsxFromFunction(stmt.declaration);
    } else if (stmt.type === "FunctionDeclaration") {
      candidate = jsxFromFunction(stmt);
    } else if (stmt.type === "ExpressionStatement") {
      candidate = stmt.expression;
    }

    if (
      !candidate ||
      (candidate.type !== "JSXElement" && candidate.type !== "JSXFragment") ||
      root
    ) {
      throw new TemplateRenderError(UNSUPPORTED);
    }
    root = candidate;
  }

  if (!root) throw new TemplateRenderError("Template has no JSX to render");
  return root;
}

function jsxFromFunction(node: t.Node): t.Node | null {
  if (node.type !== "FunctionDeclaration" && node.type !== "ArrowFunctionExpression") {
    return null;
  }
  if (node.params.length > 0 || node.async || node.generator) return null;
  if (node.body.type !== "BlockStatement") return node.body;
  const body = node.body.body;
  if (body.length !== 1 || body[0].type !== "ReturnStatement") return null;
  return body[0].argument ?? null;
}

// ─── Interpreter ───────────────────────────────────

function interpretElement(
  node: t.JSXElement | t.JSXFragment,
  ctx: Ctx,
  depth: number
): React.ReactNode {
  if (depth > MAX_DEPTH) throw new TemplateRenderError("Template is nested too deeply");
  if (++ctx.elements > MAX_ELEMENTS) throw new TemplateRenderError("Template has too many elements");

  const children = interpretChildren(node.children, ctx, depth);

  if (node.type === "JSXFragment") {
    return React.createElement(React.Fragment, null, ...children);
  }

  const nameNode = node.openingElement.name;
  if (nameNode.type !== "JSXIdentifier") {
    throw new TemplateRenderError("Unsupported element name");
  }
  const name = nameNode.name;
  let type: React.ElementType | string;
  if (Object.prototype.hasOwnProperty.call(COMPONENTS, name)) {
    type = COMPONENTS[name];
  } else if (HTML_ELEMENTS.has(name)) {
    type = name;
  } else {
    throw new TemplateRenderError(`Element <${name}> is not allowed`);
  }

  const props: Record<string, unknown> = {};
  for (const attr of node.openingElement.attributes) {
    if (attr.type !== "JSXAttribute" || attr.name.type !== "JSXIdentifier") {
      throw new TemplateRenderError("Spread and namespaced attributes are not allowed");
    }
    const propName = attr.name.name;
    if (!PROP_NAME.test(propName) || /^on/i.test(propName) || propName === "ref" || propName === "key") {
      throw new TemplateRenderError(`Attribute "${propName}" is not allowed`);
    }

    let value: Literal = true;
    if (attr.value) {
      if (attr.value.type === "StringLiteral") value = attr.value.value;
      else if (attr.value.type === "JSXExpressionContainer") {
        if (attr.value.expression.type === "JSXEmptyExpression") continue;
        value = interpretLiteral(attr.value.expression, 0);
      } else {
        throw new TemplateRenderError(`Unsupported value for "${propName}"`);
      }
    }

    if (propName === "dangerouslySetInnerHTML") {
      // Raw HTML blocks: the user's own email markup. Only ever shown in
      // sandboxed iframes or sent as email, never served on the app origin.
      if (
        typeof type !== "string" ||
        !value || typeof value !== "object" ||
        Object.keys(value).length !== 1 ||
        typeof value.__html !== "string"
      ) {
        throw new TemplateRenderError("Invalid raw HTML block");
      }
      props.dangerouslySetInnerHTML = { __html: value.__html };
      continue;
    }

    if (URL_PROPS.has(propName) && typeof value === "string" && DANGEROUS_URL.test(value)) {
      value = "#";
    }
    props[propName] = value;
  }

  if (props.dangerouslySetInnerHTML && children.length > 0) {
    throw new TemplateRenderError("Raw HTML blocks cannot have children");
  }

  return React.createElement(type, props, ...children);
}

function interpretChildren(
  children: t.JSXElement["children"],
  ctx: Ctx,
  depth: number
): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (const child of children) {
    switch (child.type) {
      case "JSXText": {
        const text = cleanJsxText(child.value);
        if (text) out.push(text);
        break;
      }
      case "JSXElement":
      case "JSXFragment":
        out.push(interpretElement(child, ctx, depth + 1));
        break;
      case "JSXExpressionContainer": {
        if (child.expression.type === "JSXEmptyExpression") break; // comment
        const v = interpretLiteral(child.expression, 0);
        if (typeof v === "string" || typeof v === "number") out.push(v);
        else if (v !== null && typeof v !== "boolean") {
          throw new TemplateRenderError("Objects are not valid as children");
        }
        break;
      }
      default:
        throw new TemplateRenderError(UNSUPPORTED);
    }
  }
  return out;
}

function interpretLiteral(node: t.Node, depth: number): Literal {
  if (depth > 8) throw new TemplateRenderError("Value is nested too deeply");

  switch (node.type) {
    case "StringLiteral":
    case "NumericLiteral":
    case "BooleanLiteral":
      return node.value;
    case "NullLiteral":
      return null;
    case "TemplateLiteral":
      if (node.expressions.length > 0) throw new TemplateRenderError(UNSUPPORTED);
      return node.quasis.map((q) => q.value.cooked ?? q.value.raw).join("");
    case "UnaryExpression":
      if (node.operator === "-" && node.argument.type === "NumericLiteral") {
        return -node.argument.value;
      }
      throw new TemplateRenderError(UNSUPPORTED);
    case "ObjectExpression": {
      const obj: { [k: string]: Literal } = Object.create(null);
      for (const prop of node.properties) {
        if (prop.type !== "ObjectProperty" || prop.computed) {
          throw new TemplateRenderError(UNSUPPORTED);
        }
        let key: string;
        if (prop.key.type === "Identifier") key = prop.key.name;
        else if (prop.key.type === "StringLiteral") key = prop.key.value;
        else throw new TemplateRenderError(UNSUPPORTED);
        if (key === "__proto__" || key === "constructor" || key === "prototype") {
          throw new TemplateRenderError(`Property "${key}" is not allowed`);
        }
        obj[key] = interpretLiteral(prop.value, depth + 1);
      }
      return { ...obj };
    }
    default:
      throw new TemplateRenderError(UNSUPPORTED);
  }
}

/** JSX whitespace semantics (same rules as Babel/TypeScript). */
function cleanJsxText(value: string): string {
  const lines = value.split(/\r\n|\n|\r/);
  let lastNonEmptyLine = 0;
  for (let i = 0; i < lines.length; i++) {
    if (/[^ \t]/.test(lines[i])) lastNonEmptyLine = i;
  }
  let str = "";
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].replace(/\t/g, " ");
    if (i !== 0) line = line.replace(/^[ ]+/, "");
    if (i !== lines.length - 1) line = line.replace(/[ ]+$/, "");
    if (line) {
      if (i !== lastNonEmptyLine) line += " ";
      str += line;
    }
  }
  return str;
}

// ─── HTML pretty-printer ───────────────────────────

const VOID_TAGS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr",
]);

export function formatHtml(html: string): string {
  let result = "";
  let indent = 0;
  const tab = "  ";
  const tokens = html.match(/(<[^>]+>|[^<]+)/g);
  if (!tokens) return html;

  for (const token of tokens) {
    const trimmed = token.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("</")) {
      indent = Math.max(0, indent - 1);
      result += tab.repeat(indent) + trimmed + "\n";
    } else if (trimmed.startsWith("<")) {
      const tagName = trimmed.match(/<\/?(\w+)/)?.[1]?.toLowerCase() ?? "";
      const isSelfClosing = trimmed.endsWith("/>") || VOID_TAGS.has(tagName);
      const isDoctype = trimmed.startsWith("<!");
      result += tab.repeat(indent) + trimmed + "\n";
      if (!isSelfClosing && !isDoctype) indent++;
    } else {
      result += tab.repeat(indent) + trimmed + "\n";
    }
  }

  return result.trimEnd();
}
