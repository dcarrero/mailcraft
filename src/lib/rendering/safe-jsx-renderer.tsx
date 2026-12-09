/**
 * Safe server-side renderer for email templates.
 *
 * SECURITY: this module NEVER executes the template source. No `eval`,
 * no `new Function`. (`vm` is only used, via time-limit.ts, to put a hard
 * CPU limit on rendering; it never evaluates template code.) The JSX is parsed with @babel/parser and the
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
import { createRequire } from "node:module";
import { isTimeoutError, runWithTimeLimit } from "./time-limit";
import { makeT, msg, type T as Translate, type TranslateVars } from "@/lib/i18n/translate";

// Loaded at runtime: Next.js forbids importing react-dom/server from app
// code, but we need its synchronous renderer for the time-limited pre-render.
const nodeRequire = createRequire(import.meta.url);
let staticMarkup: ((el: React.ReactElement) => string) | null = null;
function renderToStaticMarkup(el: React.ReactElement): string {
  staticMarkup ??= (nodeRequire("react-dom/server") as typeof import("react-dom/server"))
    .renderToStaticMarkup;
  return staticMarkup(el);
}
import {
  Body, Button, CodeBlock, Column, Container, Font, Head, Heading, Hr, Html,
  Img, Link, Markdown, Preview, Row, Section, Text, dracula,
} from "@react-email/components";

/**
 * `message` is English (for logs and tests). The renderer runs outside any
 * request, so it is translated where it reaches the user:
 * `err.translated(await getT())`. Keys are marked with msg().
 */
export class TemplateRenderError extends Error {
  translated: (t: Translate) => string;
  constructor(key: string, vars?: TranslateVars) {
    super(makeT(null)(key, vars));
    this.name = "TemplateRenderError";
    this.translated = (t) => t(key, vars);
  }
}

/** The template is valid but too expensive to render (time or size). */
export class TemplateLimitError extends TemplateRenderError {
  constructor(message: string, readonly timedOut = false) {
    super(message);
    this.name = "TemplateLimitError";
  }
}

export const MAX_SOURCE_SIZE = 500_000;
const MAX_ELEMENTS = 5_000;
const MAX_DEPTH = 64;
export const MAX_HTML_SIZE = 2_000_000;
const RENDER_TIME_LIMIT_MS = 1_500;
const HEADING_TAGS = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);
// Font props end up inside a <style> tag: keep them to plain CSS values
const SAFE_FONT_VALUE = /^[\w\s,.'"()%:/+-]*$/;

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
const DANGEROUS_SCHEME = /^(javascript|vbscript|livescript|data:(?!image\/(png|jpe?g|gif|webp);))/i;

/**
 * Browsers drop tabs and newlines anywhere in a URL and control characters
 * and spaces around it, so "java\tscript:" still runs as "javascript:".
 * Compare the scheme the way the browser will read it.
 */
export function isDangerousUrl(value: string): boolean {
  // eslint-disable-next-line no-control-regex
  return DANGEROUS_SCHEME.test(value.replace(/[\u0000-\u0020\u007F-\u009F]+/g, ""));
}

type Literal = string | number | boolean | null | { [k: string]: Literal };

interface Ctx {
  elements: number;
}

/** Render JSX source (as produced by the visual editor) to HTML. */
export async function renderJsxSource(source: string): Promise<string> {
  const element = jsxSourceToElement(source);
  assertRenderable(element);
  const html = await render(element);
  return formatHtml(html);
}

/** Parse + interpret JSX source into a React element without executing it. */
export function jsxSourceToElement(source: string): React.ReactElement {
  if (typeof source !== "string" || source.length === 0) {
    throw new TemplateRenderError(msg("No template source provided"));
  }
  if (source.length > MAX_SOURCE_SIZE) {
    throw new TemplateRenderError(msg("Template source is too large"));
  }

  let ast: t.File;
  try {
    ast = parse(source, { sourceType: "module", plugins: ["jsx"] });
  } catch (err) {
    // The parser's own detail stays in English
    const details = err instanceof Error ? err.message : "parse error";
    throw new TemplateRenderError(msg("Invalid template syntax: {details}"), { details });
  }

  const root = findRootJsx(ast.program);
  const ctx: Ctx = { elements: 0 };
  const node = interpretElement(root, ctx, 0);
  if (!React.isValidElement(node)) {
    throw new TemplateRenderError(msg("Template did not produce an element"));
  }
  return node;
}

/**
 * Render once synchronously under a hard time limit before the real
 * (async) render. Markdown parsing and syntax highlighting have
 * super-linear worst cases; this stops a crafted document from blocking
 * the server, and caps the size of the output.
 */
function assertRenderable(element: React.ReactElement): void {
  let markup: string;
  try {
    markup = runWithTimeLimit(() => renderToStaticMarkup(element), RENDER_TIME_LIMIT_MS);
  } catch (err) {
    if (isTimeoutError(err)) {
      throw new TemplateLimitError(msg("Template is too complex to render"), true);
    }
    throw new TemplateRenderError(msg("Template could not be rendered"));
  }
  if (markup.length > MAX_HTML_SIZE) {
    throw new TemplateLimitError(msg("Rendered email is too large (max 2 MB)"));
  }
}

// ─── Root discovery ────────────────────────────────

const UNSUPPORTED = msg(
  "Only static templates are supported (no logic, variables or function calls)"
);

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

  if (!root) throw new TemplateRenderError(msg("Template has no JSX to render"));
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
  if (depth > MAX_DEPTH) throw new TemplateRenderError(msg("Template is nested too deeply"));
  if (++ctx.elements > MAX_ELEMENTS) throw new TemplateRenderError(msg("Template has too many elements"));

  const children = interpretChildren(node.children, ctx, depth);

  if (node.type === "JSXFragment") {
    return React.createElement(React.Fragment, null, ...children);
  }

  const nameNode = node.openingElement.name;
  if (nameNode.type !== "JSXIdentifier") {
    throw new TemplateRenderError(msg("Unsupported element name"));
  }
  const name = nameNode.name;
  let type: React.ElementType | string;
  if (Object.prototype.hasOwnProperty.call(COMPONENTS, name)) {
    type = COMPONENTS[name];
  } else if (HTML_ELEMENTS.has(name)) {
    type = name;
  } else {
    throw new TemplateRenderError(msg("Element <{name}> is not allowed"), { name });
  }

  const props: Record<string, unknown> = {};
  for (const attr of node.openingElement.attributes) {
    if (attr.type !== "JSXAttribute" || attr.name.type !== "JSXIdentifier") {
      throw new TemplateRenderError(msg("Spread and namespaced attributes are not allowed"));
    }
    const propName = attr.name.name;
    if (!PROP_NAME.test(propName) || /^on/i.test(propName) || propName === "ref" || propName === "key") {
      throw new TemplateRenderError(msg("Attribute \"{name}\" is not allowed"), { name: propName });
    }

    let value: Literal = true;
    if (attr.value) {
      if (attr.value.type === "StringLiteral") value = attr.value.value;
      else if (attr.value.type === "JSXExpressionContainer") {
        if (attr.value.expression.type === "JSXEmptyExpression") continue;
        value = interpretLiteral(attr.value.expression, 0);
      } else {
        throw new TemplateRenderError(msg("Unsupported value for \"{name}\""), { name: propName });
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
        throw new TemplateRenderError(msg("Invalid raw HTML block"));
      }
      props.dangerouslySetInnerHTML = { __html: value.__html };
      continue;
    }

    if (propName === "as" && (typeof value !== "string" || !HEADING_TAGS.has(value))) {
      throw new TemplateRenderError(msg("Attribute \"as\" must be a heading tag"));
    }
    if (name === "Font" && typeof value === "string" && !SAFE_FONT_VALUE.test(value)) {
      throw new TemplateRenderError(msg("Invalid font value"));
    }
    if (URL_PROPS.has(propName) && typeof value === "string" && isDangerousUrl(value)) {
      value = "#";
    }
    props[propName] = value;
  }

  if (props.dangerouslySetInnerHTML && children.length > 0) {
    throw new TemplateRenderError(msg("Raw HTML blocks cannot have children"));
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
          throw new TemplateRenderError(msg("Objects are not valid as children"));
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
  if (depth > 8) throw new TemplateRenderError(msg("Value is nested too deeply"));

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
          throw new TemplateRenderError(msg("Property \"{name}\" is not allowed"), { name: key });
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

const MAX_INDENT = 40;

export function formatHtml(html: string): string {
  let result = "";
  let indent = 0;
  const tab = "  ";
  const tokens = tokenizeHtml(html);
  if (tokens.length === 0) return html;

  for (const token of tokens) {
    const trimmed = token.trim();
    if (!trimmed) continue;

    const isTag = trimmed.startsWith("<") && trimmed.endsWith(">");
    if (isTag && trimmed.startsWith("</")) {
      indent = Math.max(0, indent - 1);
      result += tab.repeat(indent) + trimmed + "\n";
    } else if (isTag) {
      const tagName = trimmed.match(/<\/?(\w+)/)?.[1]?.toLowerCase() ?? "";
      const isSelfClosing = trimmed.endsWith("/>") || VOID_TAGS.has(tagName);
      const isDoctype = trimmed.startsWith("<!");
      result += tab.repeat(indent) + trimmed + "\n";
      if (!isSelfClosing && !isDoctype) indent = Math.min(indent + 1, MAX_INDENT);
    } else {
      result += tab.repeat(indent) + trimmed + "\n";
    }
  }

  return result.trimEnd();
}

/** Split into tags and text in linear time (a regex here can backtrack). */
function tokenizeHtml(html: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  let gt = -1; // cached position of the first ">" at or after i
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      tokens.push(html.slice(i));
      break;
    }
    if (lt > i) tokens.push(html.slice(i, lt));
    if (gt < lt) gt = html.indexOf(">", lt);
    if (gt === -1) {
      tokens.push(html.slice(lt));
      break;
    }
    const nextLt = html.indexOf("<", lt + 1);
    if (nextLt !== -1 && nextLt < gt) {
      // "<" without its own ">": plain text
      tokens.push(html.slice(lt, nextLt));
      i = nextLt;
      continue;
    }
    tokens.push(html.slice(lt, gt + 1));
    i = gt + 1;
  }
  return tokens;
}
