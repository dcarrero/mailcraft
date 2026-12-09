import Link from "next/link";
import { SiteCredits } from "@/components/layout/site-footer";
import type { LegalInfo } from "@/lib/legal";
import { getT } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/translate";

const PAGES = [
  { href: "/legal", label: msg("Legal Notice") },
  { href: "/privacy", label: msg("Privacy Policy") },
  { href: "/terms", label: msg("Terms of Service") },
  { href: "/cookies", label: msg("Cookie Policy") },
];

export async function LegalPage({
  title,
  path,
  legal,
  children,
}: {
  title: string;
  path: string;
  legal: LegalInfo;
  children: React.ReactNode;
}) {
  const t = await getT();
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 py-16 focus:outline-none">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t("Back to home")}
      </Link>

      <h1 className="mt-8 font-display text-[1.75rem] text-text-primary">{title}</h1>
      <p className="mt-2 text-sm text-text-muted">{t("Last updated: {date}", { date: legal.lastUpdated })}</p>

      {!legal.configured && (
        <div className="mt-6 rounded-[var(--radius-sm)] border border-border bg-accent-light px-4 py-3 text-sm text-text-secondary">
          <strong className="text-text-primary">{t("Template.")}</strong>{" "}
          {t(
            "This page is a generic template shipped with MailCraft. The operator of this instance must fill in their details with the {vars} environment variables and have the text reviewed for their jurisdiction before using it in production."
          )
            .split("{vars}")
            .flatMap((part, i) => (i === 0 ? [part] : [<code key={i}>LEGAL_*</code>, part]))}
        </div>
      )}

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-secondary">{children}</div>

      <nav className="mt-12 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">{t("Other legal pages")}</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {PAGES.filter((p) => p.href !== path).map((p) => (
            <Link key={p.href} href={p.href} className="text-sm text-text-secondary transition-colors hover:text-accent">
              {t(p.label)}
            </Link>
          ))}
        </div>
      </nav>

      <div className="mt-16 flex flex-col gap-1 border-t border-border pt-6">
        <Link href="/" className="text-sm text-text-muted transition-colors hover:text-text-primary">MailCraft</Link>
        <SiteCredits />
      </div>
    </main>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="mt-6 text-lg font-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

export function Mail({ legal }: { legal: LegalInfo }) {
  return legal.configured ? (
    <a href={`mailto:${legal.contactEmail}`} className="text-accent hover:underline">{legal.contactEmail}</a>
  ) : (
    <span>{legal.contactEmail}</span>
  );
}
