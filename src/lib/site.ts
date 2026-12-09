/** Project-wide constants. The public URL is configured, never hardcoded. */
export const SITE_NAME = "MailCraft";
// Set from package.json in next.config.ts, so the client bundle never
// includes package.json itself
export const APP_VERSION: string = process.env.NEXT_PUBLIC_APP_VERSION ?? "dev";
export const REPO_URL = "https://github.com/dcarrero/mailcraft";
export const AUTHOR_NAME = "Color Vivo Internet, SL";
export const AUTHOR_URL = "https://colorvivo.com";

/**
 * Public URL of this instance: NEXT_PUBLIC_SITE_URL, then AUTH_URL, then
 * localhost. NEXT_PUBLIC_* values are read at build time.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.AUTH_URL || "http://localhost:3000";
  try {
    const url = new URL(raw);
    return url.origin;
  } catch {
    return "http://localhost:3000";
  }
}

/** Sender for magic links and test emails. */
export function getEmailFrom(): string {
  const configured = process.env.EMAIL_FROM || process.env.SMTP_FROM;
  if (configured) return configured;
  return `${SITE_NAME} <noreply@${new URL(getSiteUrl()).hostname}>`;
}
