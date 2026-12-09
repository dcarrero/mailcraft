import type { ValidationError } from "./types";

export class JsxValidationError extends Error {
  public errors: ValidationError[];

  constructor(errors: ValidationError[]) {
    const summary = errors
      .slice(0, 5)
      .map((e) => e.message)
      .join("; ");
    super(`JSX validation failed: ${summary}`);
    this.name = "JsxValidationError";
    this.errors = errors;
  }
}

export class RenderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RenderError";
  }
}
