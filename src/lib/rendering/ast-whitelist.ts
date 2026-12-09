// ─── AST Node Whitelist ─────────────────────────────
// Only these node types are allowed in user-provided JSX.
// Everything else is rejected.

export const ALLOWED_NODE_TYPES = new Set<string>([
  // Program structure
  "File",
  "Program",
  "ExpressionStatement",
  "InterpreterDirective",

  // JSX
  "JSXElement",
  "JSXOpeningElement",
  "JSXClosingElement",
  "JSXIdentifier",
  "JSXMemberExpression",
  "JSXNamespacedName",
  "JSXAttribute",
  "JSXSpreadAttribute",
  "JSXExpressionContainer",
  "JSXText",
  "JSXFragment",
  "JSXOpeningFragment",
  "JSXClosingFragment",
  "JSXEmptyExpression",

  // Literals
  "StringLiteral",
  "NumericLiteral",
  "BooleanLiteral",
  "NullLiteral",
  "TemplateLiteral",
  "TemplateElement",

  // Expressions for JSX attribute values and children
  "Identifier",
  "MemberExpression",
  "ObjectExpression",
  "ObjectProperty",
  "ArrayExpression",
  "ConditionalExpression",
  "LogicalExpression",
  "UnaryExpression",
  "BinaryExpression",
  "ArrowFunctionExpression",
  "CallExpression",
  "SpreadElement",

  // Declarations (const/let for local variables)
  "VariableDeclaration",
  "VariableDeclarator",

  // Block structure
  "BlockStatement",
  "ReturnStatement",
  "ParenthesizedExpression",

  // Function wrapper (added by compiler for validation)
  "FunctionDeclaration",
]);

// ─── React Email Component Whitelist ────────────────
// Only these identifiers are valid as JSX element names.

export const ALLOWED_JSX_COMPONENTS = new Set<string>([
  "Body",
  "Button",
  "CodeBlock",
  "CodeInline",
  "Column",
  "Container",
  "Font",
  "Head",
  "Heading",
  "Hr",
  "Html",
  "Img",
  "Link",
  "Markdown",
  "Preview",
  "Row",
  "Section",
  "Tailwind",
  "Text",
  "Fragment",
]);

// ─── Allowed HTML Elements ──────────────────────────
// Standard HTML elements safe in email context.

export const ALLOWED_HTML_ELEMENTS = new Set<string>([
  "a", "abbr", "b", "blockquote", "br", "caption", "center",
  "cite", "code", "col", "colgroup", "dd", "del", "div", "dl",
  "dt", "em", "font", "h1", "h2", "h3", "h4", "h5", "h6",
  "hr", "i", "img", "ins", "li", "ol", "p", "pre", "s",
  "small", "span", "strong", "sub", "sup", "table", "tbody",
  "td", "tfoot", "th", "thead", "tr", "u", "ul",
]);

// ─── Safe Expression Identifiers ────────────────────
// Identifiers allowed in expressions (not as JSX tags).

export const ALLOWED_EXPRESSION_IDENTIFIERS = new Set<string>([
  "Array", "String", "Number", "Boolean", "Object",
  "Math", "JSON",
  "undefined", "null", "true", "false", "NaN", "Infinity",
  "parseInt", "parseFloat", "isNaN", "isFinite",
  "encodeURIComponent", "decodeURIComponent",
  "React", "Fragment",
  // All component names are also valid identifiers
  ...ALLOWED_JSX_COMPONENTS,
]);

// ─── Blocked Identifiers ────────────────────────────
// These must NEVER appear anywhere in user code.

export const BLOCKED_IDENTIFIERS = new Set<string>([
  "eval", "Function", "constructor",
  "window", "globalThis", "self", "global",
  "document", "location", "navigator",
  "process", "require", "module", "exports", "__dirname", "__filename",
  "setTimeout", "setInterval", "setImmediate",
  "fetch", "XMLHttpRequest", "WebSocket",
  "Proxy", "Reflect",
  "SharedArrayBuffer", "Atomics",
  "importScripts",
]);

// ─── Blocked Attribute Prefixes ─────────────────────

export const BLOCKED_ATTRIBUTE_PREFIXES = ["on", "dangerously"];

// ─── Blocked URI Protocols ──────────────────────────

export const BLOCKED_URI_PROTOCOLS = [
  "javascript:",
  "data:text/html",
  "vbscript:",
];

// ─── Blocked Property Access ────────────────────────

export const BLOCKED_PROPERTIES = new Set<string>([
  "__proto__",
  "constructor",
  "prototype",
]);

// ─── Limits ─────────────────────────────────────────

export const MAX_CODE_SIZE = 64 * 1024; // 64 KB
export const MAX_AST_NODES = 5000;
