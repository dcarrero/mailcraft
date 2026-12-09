"use client";

import { createContext, useContext, useMemo } from "react";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { makeT, type Messages, type T } from "./translate";

const I18nContext = createContext<{ locale: Locale; messages: Messages | null }>({
  locale: DEFAULT_LOCALE,
  messages: null,
});

export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages | null; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, messages }), [locale, messages]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useT(): T {
  const { messages } = useContext(I18nContext);
  return useMemo(() => makeT(messages), [messages]);
}

export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}
