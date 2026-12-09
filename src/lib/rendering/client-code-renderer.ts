/**
 * Client-side JSX compilation for the preview panel.
 * Runs entirely in the user's browser — no server RCE risk.
 *
 * Dependencies are lazy-loaded to avoid bloating the initial bundle
 * for users who only use visual mode.
 */

import { validateJsx } from "./ast-validator";
import { SCOPE_PARAM_NAMES, SCOPE_PARAM_VALUES } from "./component-scope";
import type { ValidationResult } from "./types";

// Lazy-loaded dependencies
let transformFn: ((code: string, opts: Record<string, unknown>) => { code: string }) | null = null;
let renderFn: typeof import("@react-email/render").render | null = null;

async function getTransform() {
  if (!transformFn) {
    const { transform } = await import("sucrase");
    transformFn = transform as unknown as typeof transformFn;
  }
  return transformFn!;
}

async function getRender() {
  if (!renderFn) {
    const { render } = await import("@react-email/render");
    renderFn = render;
  }
  return renderFn!;
}

export interface ClientRenderResult {
  html: string;
  validation: ValidationResult;
}

/**
 * Compile user JSX to HTML in the browser.
 * Validates against the same AST whitelist as the server to give
 * immediate feedback about what will pass on save/export.
 */
export async function compileCodeClient(codeJsx: string): Promise<ClientRenderResult> {
  // Step 1: Validate
  const validation = validateJsx(codeJsx);
  if (!validation.valid) {
    return { html: "", validation };
  }

  // Step 2: Transform JSX → createElement
  const transform = await getTransform();
  let transformedCode: string;
  try {
    const result = transform(codeJsx, {
      transforms: ["jsx"],
      jsxRuntime: "classic",
      production: true,
    });
    transformedCode = result.code;
  } catch {
    return {
      html: "",
      validation: { valid: false, errors: [{ message: "JSX transform failed" }] },
    };
  }

  // Step 3: Execute in scoped context
  const wrappedCode = `"use strict";\nreturn (\n${transformedCode}\n);`;
  let element: unknown;
  try {
     
    const factory = new Function(...SCOPE_PARAM_NAMES, wrappedCode);
    element = factory(...SCOPE_PARAM_VALUES);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      html: "",
      validation: { valid: false, errors: [{ message: `Execution error: ${msg}` }] },
    };
  }

  // Step 4: Render to HTML
  const render = await getRender();
  try {
    const html = await render(element as React.ReactElement);
    return { html, validation };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      html: "",
      validation: { valid: false, errors: [{ message: `Render error: ${msg}` }] },
    };
  }
}
