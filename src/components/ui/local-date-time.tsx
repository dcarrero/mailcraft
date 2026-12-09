"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Date and time in the visitor's time zone. The server does not know it,
 * so it renders the date only (UTC) and the browser fills in the rest,
 * without a hydration mismatch.
 */
export function LocalDateTime({ value }: { value: Date | string }) {
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const date = new Date(value);
  const text = isClient
    ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(date)
    : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" }).format(date);
  return <time dateTime={date.toISOString()}>{text}</time>;
}
