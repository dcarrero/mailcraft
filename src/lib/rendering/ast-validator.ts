import { parse } from "@babel/parser";
import { traverseFast } from "@babel/types";
import {
  ALLOWED_NODE_TYPES,
  ALLOWED_JSX_COMPONENTS,
  ALLOWED_HTML_ELEMENTS,
  BLOCKED_IDENTIFIERS,
  BLOCKED_ATTRIBUTE_PREFIXES,
  BLOCKED_URI_PROTOCOLS,
  BLOCKED_PROPERTIES,
  MAX_CODE_SIZE,
  MAX_AST_NODES,
} from "./ast-whitelist";
import type { ValidationResult, ValidationError } from "./types";

export function validateJsx(code: string): ValidationResult {
  const errors: ValidationError[] = [];

  // Phase 1: Size limit
  if (code.length > MAX_CODE_SIZE) {
    return {
      valid: false,
      errors: [{ message: `Code exceeds ${MAX_CODE_SIZE} byte limit` }],
    };
  }

  // Phase 2: Quick string-level checks for common attack patterns
  const lowerCode = code.toLowerCase();
  if (lowerCode.includes("import(") || lowerCode.includes("require(")) {
    errors.push({ message: "Dynamic import/require is not permitted" });
  }

  // Phase 3: Parse
  let ast;
  try {
    ast = parse(code, {
      sourceType: "module",
      plugins: ["jsx"],
    });
  } catch (parseError: unknown) {
    const msg = parseError instanceof Error ? parseError.message : String(parseError);
    return { valid: false, errors: [{ message: `Syntax error: ${msg}` }] };
  }

  // Phase 4: Traverse and validate every node
  let nodeCount = 0;
  let nodeLimitExceeded = false;

  traverseFast(ast, (_node) => {
    if (nodeLimitExceeded || errors.length > 20) return;
    const node = _node as unknown as Record<string, unknown>;

    nodeCount++;
    if (nodeCount > MAX_AST_NODES) {
      nodeLimitExceeded = true;
      errors.push({ message: `AST exceeds ${MAX_AST_NODES} node limit` });
      return;
    }

    const nodeType = node.type as string;
    const loc = node.loc as { start?: { line?: number; column?: number } } | undefined;
    const line = loc?.start?.line;
    const column = loc?.start?.column;

    // 4a. Node type whitelist
    if (!ALLOWED_NODE_TYPES.has(nodeType)) {
      errors.push({
        message: `Disallowed syntax: "${nodeType}"`,
        line,
        column,
      });
      return;
    }

    // 4b. JSX component whitelist
    if (nodeType === "JSXOpeningElement") {
      const nameNode = node.name as Record<string, unknown>;
      const name = extractJsxName(nameNode);
      if (name) {
        const isLowerCase = name[0] === name[0].toLowerCase();
        if (isLowerCase && !ALLOWED_HTML_ELEMENTS.has(name)) {
          errors.push({
            message: `Disallowed HTML element: <${name}>`,
            line,
          });
        }
        if (!isLowerCase && !ALLOWED_JSX_COMPONENTS.has(name)) {
          errors.push({
            message: `Disallowed component: <${name}>. Only React Email components are permitted.`,
            line,
          });
        }
      }
    }

    // 4c. Identifier blocklist
    if (nodeType === "Identifier") {
      const name = node.name as string;
      if (BLOCKED_IDENTIFIERS.has(name)) {
        errors.push({
          message: `Blocked identifier: "${name}"`,
          line,
        });
      }
    }

    // 4d. Attribute safety
    if (nodeType === "JSXAttribute") {
      const attrName = node.name as Record<string, unknown>;
      if (attrName && (attrName.type as string) === "JSXIdentifier") {
        const name = (attrName.name as string).toLowerCase();
        if (BLOCKED_ATTRIBUTE_PREFIXES.some((p) => name.startsWith(p))) {
          errors.push({
            message: `Disallowed attribute: "${attrName.name}" (event handlers not permitted)`,
            line,
          });
        }
      }
    }

    // 4e. URI protocol check on string literals
    if (nodeType === "StringLiteral") {
      const value = node.value as string;
      if (typeof value === "string") {
        const lower = value.toLowerCase().trim();
        if (BLOCKED_URI_PROTOCOLS.some((p) => lower.startsWith(p))) {
          errors.push({
            message: `Blocked URI protocol in string: "${value.substring(0, 30)}..."`,
            line,
          });
        }
      }
    }

    // 4f. Block dangerous property access
    if (nodeType === "MemberExpression") {
      const property = node.property as Record<string, unknown>;
      if (property && (property.type as string) === "Identifier") {
        const propName = property.name as string;
        if (BLOCKED_PROPERTIES.has(propName)) {
          errors.push({
            message: `Blocked property access: ".${propName}"`,
            line,
          });
        }
      }

      // 4g. Block computed member access (bracket notation)
      if (node.computed) {
        errors.push({
          message: "Computed property access (bracket notation) is not permitted",
          line,
        });
      }
    }

    // 4h. Block import declarations that survived parsing
    if (nodeType === "ImportDeclaration" || nodeType === "ExportDeclaration" ||
        nodeType === "ExportNamedDeclaration" || nodeType === "ExportDefaultDeclaration") {
      errors.push({
        message: `${nodeType} is not permitted`,
        line,
      });
    }
  });

  return { valid: errors.length === 0, errors };
}

function extractJsxName(nameNode: Record<string, unknown>): string | null {
  if ((nameNode.type as string) === "JSXIdentifier") return nameNode.name as string;
  if ((nameNode.type as string) === "JSXMemberExpression") {
    return extractJsxName(nameNode.object as Record<string, unknown>);
  }
  return null;
}
