/**
 * Translations are keyed by the English text itself: t("Save") shows "Save"
 * in English and the Spanish entry when there is one. Missing entries fall
 * back to English. Placeholders: t("Updated {date}", { date }).
 */
export type Messages = Readonly<Record<string, string>>;
export type TranslateVars = Record<string, string | number>;
export type T = (key: string, vars?: TranslateVars) => string;

export function translate(messages: Messages | null, key: string, vars?: TranslateVars): string {
  const text = messages?.[key] ?? key;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  );
}

export function makeT(messages: Messages | null): T {
  return (key, vars) => translate(messages, key, vars);
}

/**
 * Marks text that is translated later with t(variable), e.g. menu entries
 * defined in a list. Returns the text unchanged; the messages test finds it.
 */
export const msg = (key: string): string => key;
