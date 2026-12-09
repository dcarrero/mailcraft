import Link from "next/link";
import { SiteCredits } from "@/components/layout/site-footer";
import type { LegalInfo } from "@/lib/legal";

const PAGES = [
  { href: "/legal", label: "Legal Notice" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
];

export function LegalPage({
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
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 py-16 focus:outline-none">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to home
      </Link>

      <h1 className="mt-8 font-display text-[1.75rem] text-text-primary">{title}</h1>
      <p className="mt-2 text-sm text-text-muted">Last updated: {legal.lastUpdated}</p>

      {!legal.configured && (
        <div className="mt-6 rounded-[var(--radius-sm)] border border-border bg-accent-light px-4 py-3 text-sm text-text-secondary">
          <strong className="text-text-primary">Template.</strong> This page is a generic template
          shipped with MailCraft. The operator of this instance must fill in their details with the{" "}
          <code>LEGAL_*</code> environment variables and have the text reviewed for their
          jurisdiction before using it in production.
        </div>
      )}

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-text-secondary">{children}</div>

      <nav className="mt-12 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">Other legal pages</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {PAGES.filter((p) => p.href !== path).map((p) => (
            <Link key={p.href} href={p.href} className="text-sm text-text-secondary transition-colors hover:text-accent">
              {p.label}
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
