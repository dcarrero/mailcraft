import { cache } from "react";
import { cookies, headers } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, pickLocale, type Locale } from "./config";
import { messagesFor } from "./messages";
import { makeT, type T } from "./translate";

/** The visitor's language for this request (English outside a request) */
export const getLocale = cache(async (): Promise<Locale> => {
  try {
    const [c, h] = await Promise.all([cookies(), headers()]);
    return pickLocale(c.get(LOCALE_COOKIE)?.value, h.get("accept-language"));
  } catch {
    return DEFAULT_LOCALE;
  }
});

export async function getT(): Promise<T> {
  return makeT(messagesFor(await getLocale()));
}
