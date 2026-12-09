import type { Locale } from "../config";
import type { Messages } from "../translate";
import es from "./es";

/** English is the source text, so it needs no table */
export function messagesFor(locale: Locale): Messages | null {
  return locale === "es" ? es : null;
}
