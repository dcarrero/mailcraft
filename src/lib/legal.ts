/**
 * Legal details of whoever operates this MailCraft instance.
 *
 * The legal pages are generic templates: each operator fills in their own
 * details with LEGAL_* environment variables. Until they do, the pages show
 * visible placeholders and a notice. This is not legal advice: have the
 * texts reviewed for your jurisdiction before using them in production.
 */

export interface LegalInfo {
  operatorName: string;
  address: string;
  taxId: string | null;
  registry: string | null;
  contactEmail: string;
  jurisdiction: string;
  lastUpdated: string;
  /** True when at least the operator name and contact email are set. */
  configured: boolean;
  /** Third parties actually used by this instance, from its configuration. */
  processors: { name: string; purpose: string }[];
}

const PLACEHOLDER = {
  operatorName: "[Operator name]",
  address: "[Registered address]",
  contactEmail: "[contact email]",
  jurisdiction: "[country or courts of jurisdiction]",
};

function env(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

export function getLegalInfo(): LegalInfo {
  const operatorName = env("LEGAL_OPERATOR_NAME");
  const contactEmail = env("LEGAL_CONTACT_EMAIL");

  const processors: LegalInfo["processors"] = [
    { name: "Hosting and database provider", purpose: "running the application and storing account data and templates" },
  ];
  if (process.env.SMTP_HOST) {
    processors.push({ name: "Email delivery provider (SMTP)", purpose: "sending sign-in links and test emails" });
  } else if (process.env.AUTH_RESEND_KEY) {
    processors.push({ name: "Resend", purpose: "sending sign-in links and test emails" });
  }
  if (process.env.AUTH_GOOGLE_ID) {
    processors.push({ name: "Google", purpose: "optional sign-in with a Google account" });
  }
  if (process.env.AUTH_GITHUB_ID) {
    processors.push({ name: "GitHub", purpose: "optional sign-in with a GitHub account" });
  }
  if (process.env.NEXT_PUBLIC_GA_ID) {
    processors.push({ name: "Google Analytics", purpose: "aggregated, cookieless usage statistics" });
  }

  return {
    operatorName: operatorName ?? PLACEHOLDER.operatorName,
    address: env("LEGAL_OPERATOR_ADDRESS") ?? PLACEHOLDER.address,
    taxId: env("LEGAL_OPERATOR_TAX_ID"),
    registry: env("LEGAL_OPERATOR_REGISTRY"),
    contactEmail: contactEmail ?? PLACEHOLDER.contactEmail,
    jurisdiction: env("LEGAL_JURISDICTION") ?? PLACEHOLDER.jurisdiction,
    lastUpdated: env("LEGAL_LAST_UPDATED") ?? "December 2026",
    configured: Boolean(operatorName && contactEmail),
    processors,
  };
}
