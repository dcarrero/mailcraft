import Link from "next/link";
import { SiteCredits } from "@/components/layout/site-footer";
import { getT } from "@/lib/i18n/server";

export default async function LandingPage() {
  const t = await getT();
  return (
    <div className="flex min-h-screen flex-col">
      {/* ── Navigation ── */}
      <nav aria-label={t("Main")} className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-6 py-5 lg:px-0">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent">
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              className="text-text-inverse"
            >
              <path
                d="M2 4.5A2.5 2.5 0 014.5 2h7A2.5 2.5 0 0114 4.5v.42l-6 3.6-6-3.6V4.5z"
                fill="currentColor"
              />
              <path
                d="M2 6.08v5.42A2.5 2.5 0 004.5 14h7a2.5 2.5 0 002.5-2.5V6.08l-5.69 3.41a.75.75 0 01-.62 0L2 6.08z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="font-display text-[22px] text-text-primary">
            Mail<span className="text-accent">Craft</span>
          </span>
        </div>
        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            {t("Sign in")}
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
          >
            {t("Get started free")}
          </Link>
        </div>
      </nav>

      <main id="main" tabIndex={-1} className="focus:outline-none">
      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pt-16 pb-20 lg:px-0 lg:pt-24 lg:pb-28">
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] leading-[1.1] text-text-primary sm:text-[3.5rem]">
            {t("Build beautiful emails,")}{" "}
            <span className="italic">{t("visually.")}</span>
          </h1>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-text-secondary">
            {t(
              "MailCraft is the free email template builder with a visual drag & drop editor and React Email under the hood. No design skills needed."
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
            >
              {t("Start building — it's free")}
            </Link>
            <Link
              href="/gallery"
              className="rounded-full border border-border px-7 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-border-muted"
            >
              {t("Browse templates")}
            </Link>
          </div>
        </div>

        {/* Editor mockup */}
        <div className="mt-14 overflow-hidden rounded-[14px] border border-border bg-surface shadow-lg">
          <div className="flex h-8 items-center gap-1.5 border-b border-border-muted bg-bg px-4">
            <div className="h-2.5 w-2.5 rounded-full bg-border" />
            <div className="h-2.5 w-2.5 rounded-full bg-border" />
            <div className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="ml-3 text-xs text-text-muted">
              {t("MailCraft Editor")}
            </span>
          </div>
          <div className="flex h-[320px] sm:h-[380px]">
            {/* Sidebar blocks */}
            <div className="hidden w-[180px] flex-shrink-0 border-r border-border-muted bg-bg p-3 sm:block">
              <div className="mb-2 text-[11px] font-semibold tracking-wide text-text-muted uppercase">
                {t("Blocks")}
              </div>
              <div className="space-y-2">
                <div className="h-7 rounded-[6px] bg-border-muted" />
                <div className="h-7 rounded-[6px] bg-border-muted" />
                <div className="h-7 rounded-[6px] bg-accent-light" />
                <div className="h-7 rounded-[6px] bg-border-muted" />
                <div className="h-7 rounded-[6px] bg-border-muted" />
                <div className="h-7 rounded-[6px] bg-border-muted" />
                <div className="h-7 rounded-[6px] bg-border-muted" />
              </div>
            </div>
            {/* Canvas */}
            <div className="flex flex-1 items-start justify-center overflow-hidden bg-bg p-6">
              <div className="w-full max-w-[420px] rounded-[10px] bg-surface p-6 shadow-md">
                <div className="mx-auto mb-4 h-6 w-24 rounded-[6px] bg-accent" />
                <div className="mb-3 h-3 w-full rounded bg-border-muted" />
                <div className="mb-3 h-3 w-4/5 rounded bg-border-muted" />
                <div className="mb-5 h-3 w-3/5 rounded bg-border-muted" />
                <div className="mb-4 h-32 w-full rounded-[6px] bg-accent-light" />
                <div className="mb-3 h-3 w-full rounded bg-border-muted" />
                <div className="mb-5 h-3 w-2/3 rounded bg-border-muted" />
                <div className="mx-auto h-8 w-32 rounded-full bg-accent" />
              </div>
            </div>
            {/* Properties panel */}
            <div className="hidden w-[200px] flex-shrink-0 border-l border-border-muted bg-bg p-3 md:block">
              <div className="mb-2 text-[11px] font-semibold tracking-wide text-text-muted uppercase">
                {t("Properties")}
              </div>
              <div className="space-y-3">
                <div>
                  <div className="mb-1 h-2 w-12 rounded bg-border-muted" />
                  <div className="h-7 rounded-[6px] border border-border-muted bg-surface" />
                </div>
                <div>
                  <div className="mb-1 h-2 w-16 rounded bg-border-muted" />
                  <div className="h-7 rounded-[6px] border border-border-muted bg-surface" />
                </div>
                <div>
                  <div className="mb-1 h-2 w-10 rounded bg-border-muted" />
                  <div className="flex gap-1.5">
                    <div className="h-6 w-6 rounded-[6px] bg-accent" />
                    <div className="h-6 w-6 rounded-[6px] bg-text-primary" />
                    <div className="h-6 w-6 rounded-[6px] bg-border" />
                    <div className="h-6 w-6 rounded-[6px] bg-info" />
                  </div>
                </div>
                <div>
                  <div className="mb-1 h-2 w-14 rounded bg-border-muted" />
                  <div className="h-7 rounded-[6px] border border-border-muted bg-surface" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-t border-border-muted bg-surface">
        <div className="mx-auto w-full max-w-[1120px] px-6 py-20 lg:px-0 lg:py-28">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">
            {t("Everything you need")}
          </p>
          <h2 className="mt-2 max-w-md font-display text-[1.75rem] text-text-primary">
            {t("The tools to go from blank canvas to inbox")}
          </h2>

          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Visual Editor")}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("Drag, drop, customize. 16 block types from headings to buttons, columns to dividers.")}
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                React Email
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("Production-grade JSX under the hood. Every template compiles to bullet-proof HTML.")}
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("27 Templates")}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("Gallery of professionally designed templates. Pick one and make it yours.")}
              </p>
            </div>

            {/* Feature 4 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13.5" cy="6.5" r="2.5" />
                  <path d="M17.5 10.5c-1.5 1-3.5 1-5 0" />
                  <circle cx="8.5" cy="13.5" r="2.5" />
                  <path d="M12.5 17.5c-1.5 1-3.5 1-5 0" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Brand Kit")}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("Define your colors, fonts, and logo once. Apply your brand to any template instantly.")}
              </p>
            </div>

            {/* Feature 5 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Export Anywhere")}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("Download clean HTML or send test emails. Works with every ESP on the planet.")}
              </p>
            </div>

            {/* Feature 6 */}
            <div>
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-light text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
                  <polyline points="13 2 13 9 20 9" />
                  <line x1="10" y1="13" x2="14" y2="13" />
                  <line x1="10" y1="17" x2="14" y2="17" />
                </svg>
              </div>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Code View")}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                {t("See JSX, HTML, and plain text. Full CodeMirror 6 editor for developers who want control.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="border-t border-border-muted">
        <div className="mx-auto w-full max-w-[1120px] px-6 py-20 lg:px-0 lg:py-28">
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">
            {t("How it works")}
          </p>
          <h2 className="mt-2 font-display text-[1.75rem] text-text-primary">
            {t("Three steps. Zero friction.")}
          </h2>

          <div className="mt-14 grid gap-12 sm:grid-cols-3">
            <div className="relative pl-12">
              <span className="absolute left-0 top-0 font-display text-[2.5rem] leading-none text-accent/20">
                1
              </span>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Pick a template or start blank")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                {t("Choose from 27 professionally designed templates or begin with an empty canvas.")}
              </p>
            </div>
            <div className="relative pl-12">
              <span className="absolute left-0 top-0 font-display text-[2.5rem] leading-none text-accent/20">
                2
              </span>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Customize with drag & drop")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                {t("Add blocks, edit text, change colors. The visual editor makes it feel like designing a page, not coding a table.")}
              </p>
            </div>
            <div className="relative pl-12">
              <span className="absolute left-0 top-0 font-display text-[2.5rem] leading-none text-accent/20">
                3
              </span>
              <h3 className="text-[15px] font-semibold text-text-primary">
                {t("Export HTML and send")}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                {t("Download the compiled HTML, copy it, or send a test email. It works in every inbox.")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Template gallery preview ── */}
      <section className="border-t border-border-muted bg-surface">
        <div className="mx-auto w-full max-w-[1120px] px-6 py-20 lg:px-0 lg:py-28">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold tracking-wide text-accent uppercase">
                {t("Template gallery")}
              </p>
              <h2 className="mt-2 font-display text-[1.75rem] text-text-primary">
                {t("Start with something beautiful")}
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              {t("View all templates")} &rarr;
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {/* Card 1 */}
            <div className="group overflow-hidden rounded-[14px] border border-border bg-bg transition-shadow hover:shadow-md">
              <div className="flex h-52 items-center justify-center bg-accent-light/50 p-6">
                <div className="w-full max-w-[180px] rounded-[6px] bg-surface p-4 shadow-sm">
                  <div className="mx-auto mb-2 h-3 w-12 rounded bg-accent" />
                  <div className="mb-1.5 h-2 w-full rounded bg-border-muted" />
                  <div className="mb-1.5 h-2 w-4/5 rounded bg-border-muted" />
                  <div className="mb-3 h-2 w-3/5 rounded bg-border-muted" />
                  <div className="mx-auto h-5 w-16 rounded-full bg-accent" />
                </div>
              </div>
              <div className="px-4 py-3">
                <h3 className="text-sm font-semibold text-text-primary">
                  {t("Welcome Series")}
                </h3>
                <p className="text-xs text-text-muted">{t("Onboarding")}</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group overflow-hidden rounded-[14px] border border-border bg-bg transition-shadow hover:shadow-md">
              <div className="flex h-52 items-center justify-center bg-info-light/50 p-6">
                <div className="w-full max-w-[180px] rounded-[6px] bg-surface p-4 shadow-sm">
                  <div className="mb-2 h-16 w-full rounded bg-info/10" />
                  <div className="mb-1.5 h-2 w-full rounded bg-border-muted" />
                  <div className="mb-1.5 h-2 w-3/4 rounded bg-border-muted" />
                  <div className="mx-auto h-5 w-20 rounded-full bg-info" />
                </div>
              </div>
              <div className="px-4 py-3">
                <h3 className="text-sm font-semibold text-text-primary">
                  {t("Product Launch")}
                </h3>
                <p className="text-xs text-text-muted">{t("Announcement")}</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group overflow-hidden rounded-[14px] border border-border bg-bg transition-shadow hover:shadow-md">
              <div className="flex h-52 items-center justify-center bg-success-light/50 p-6">
                <div className="w-full max-w-[180px] rounded-[6px] bg-surface p-4 shadow-sm">
                  <div className="mx-auto mb-2 h-3 w-10 rounded bg-success" />
                  <div className="mb-1.5 h-2 w-full rounded bg-border-muted" />
                  <div className="mb-1.5 h-2 w-4/5 rounded bg-border-muted" />
                  <div className="mb-3 h-2 w-2/3 rounded bg-border-muted" />
                  <div className="flex gap-1.5">
                    <div className="h-5 flex-1 rounded-full bg-success" />
                    <div className="h-5 flex-1 rounded-full bg-border-muted" />
                  </div>
                </div>
              </div>
              <div className="px-4 py-3">
                <h3 className="text-sm font-semibold text-text-primary">
                  {t("Monthly Newsletter")}
                </h3>
                <p className="text-xs text-text-muted">{t("Newsletter")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Roadmap ── */}
      <section className="border-t border-border-muted bg-surface">
        <div className="mx-auto w-full max-w-[1120px] px-6 py-24 lg:px-0">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">{t("Roadmap")}</span>
            <h2 className="mt-2 font-display text-[2rem] text-text-primary">
              {t("What's coming next")}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-text-secondary">
              {t("MailCraft is open source. Here's what's planned next.")}
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-[14px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {/* Now */}
            <div className="flex flex-col gap-3 bg-surface p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-[10px] font-bold text-white">&#10003;</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-success">{t("Live now")}</span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">{t("Visual Editor")}</h3>
              <ul className="flex flex-col gap-1.5 text-[13px] text-text-secondary">
                <li>{t("30 block types")}</li>
                <li>{t("Drag & drop everywhere")}</li>
                <li>{t("Brand Kit with presets")}</li>
                <li>{t("27-template gallery")}</li>
                <li>{t("HTML & text export")}</li>
                <li>{t("Test email sending")}</li>
              </ul>
            </div>

            {/* Q2 2026 */}
            <div className="flex flex-col gap-3 bg-surface p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">2</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">{t("Q2 2026")}</span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">{t("Polish & Integrate")}</h3>
              <ul className="flex flex-col gap-1.5 text-[13px] text-text-secondary">
                <li>{t("Image uploads (not just URLs)")}</li>
                <li>{t("API keys for developers")}</li>
                <li>{t("Template versioning")}</li>
                <li>{t("More gallery templates")}</li>
                <li>{t("Custom fonts upload")}</li>
                <li>{t("Responsive preview (mobile)")}</li>
              </ul>
            </div>

            {/* Q3 2026 */}
            <div className="flex flex-col gap-3 bg-surface p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-border text-[10px] font-bold text-text-muted">3</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">{t("Q3 2026")}</span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">{t("Teams & Collaboration")}</h3>
              <ul className="flex flex-col gap-1.5 text-[13px] text-text-secondary">
                <li>{t("Shared folders")}</li>
                <li>{t("Team roles & permissions")}</li>
                <li>{t("Comments on templates")}</li>
                <li>{t("Activity log")}</li>
                <li>{t("ESP integrations (Mailchimp, SendGrid)")}</li>
              </ul>
            </div>

            {/* Q4 2026 */}
            <div className="flex flex-col gap-3 bg-surface p-6">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-border text-[10px] font-bold text-text-muted">4</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">{t("Q4 2026")}</span>
              </div>
              <h3 className="text-base font-semibold text-text-primary">{t("Scale & Automate")}</h3>
              <ul className="flex flex-col gap-1.5 text-[13px] text-text-secondary">
                <li>{t("AI template generation")}</li>
                <li>{t("Dynamic content (merge tags)")}</li>
                <li>{t("A/B testing previews")}</li>
                <li>{t("Webhooks & automation")}</li>
                <li>{t("White-label option")}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border-muted">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-6 py-24 text-center lg:px-0 lg:py-32">
          <h2 className="font-display text-[2rem] text-text-primary sm:text-[2.5rem]">
            {t("Ready to build?")}
          </h2>
          <p className="mt-3 max-w-md text-text-secondary">
            {t("Create your first email template in under five minutes. Free for up to 6 templates.")}
          </p>
          <Link
            href="/login"
            className="mt-8 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
          >
            {t("Get started free")}
          </Link>
        </div>
      </section>

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border-muted">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-6 py-8 lg:px-0">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-accent">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-text-inverse">
                  <path d="M2 4.5A2.5 2.5 0 014.5 2h7A2.5 2.5 0 0114 4.5v.42l-6 3.6-6-3.6V4.5z" fill="currentColor" />
                  <path d="M2 6.08v5.42A2.5 2.5 0 004.5 14h7a2.5 2.5 0 002.5-2.5V6.08l-5.69 3.41a.75.75 0 01-.62 0L2 6.08z" fill="currentColor" />
                </svg>
              </div>
              <span className="font-display text-base text-text-primary">
                Mail<span className="text-accent">Craft</span>
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-text-muted">
              <a href="https://github.com/dcarrero/mailcraft" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text-secondary">GitHub</a>
              <Link href="/privacy" className="transition-colors hover:text-text-secondary">{t("Privacy")}</Link>
              <Link href="/terms" className="transition-colors hover:text-text-secondary">{t("Terms")}</Link>
              <Link href="/cookies" className="transition-colors hover:text-text-secondary">{t("Cookies")}</Link>
              <Link href="/legal" className="transition-colors hover:text-text-secondary">{t("Legal")}</Link>
            </div>
          </div>
          <SiteCredits className="items-center text-center sm:items-start sm:text-left" />
        </div>
      </footer>
    </div>
  );
}
