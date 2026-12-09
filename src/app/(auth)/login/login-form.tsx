"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/translate";

const SEND_FAILED = msg(
  "We couldn't send the sign-in link. If you asked for several links in a row, wait a few minutes and try again."
);

export function LoginForm({
  showDevLogin = false,
  showGoogle = false,
  showGithub = false,
  callbackUrl = "/dashboard",
  initialError = null,
}: {
  showDevLogin?: boolean;
  showGoogle?: boolean;
  showGithub?: boolean;
  callbackUrl?: string;
  initialError?: string | null;
}) {
  const t = useT();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await signIn("email", { email, redirect: false, callbackUrl });
      if (result?.error) setError(t(SEND_FAILED));
      else setSent(true);
    } catch {
      setError(t(SEND_FAILED));
    } finally {
      setLoading(false);
    }
  }

  async function handleDevLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await signIn("dev-login", {
      email: email || "dev@example.com",
      callbackUrl,
    });
    setLoading(false);
  }

  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-surface p-6 shadow-sm">
      {/* OAuth providers */}
      {(showGoogle || showGithub) && (
        <>
          <div className="space-y-2">
            {showGoogle && (
              <button
                onClick={() => signIn("google", { callbackUrl })}
                className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-100 hover:bg-border-muted"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                {t("Continue with {provider}", { provider: "Google" })}
              </button>
            )}
            {showGithub && (
              <button
                onClick={() => signIn("github", { callbackUrl })}
                className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-100 hover:bg-border-muted"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                {t("Continue with {provider}", { provider: "GitHub" })}
              </button>
            )}
          </div>
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border-muted" />
            <span className="text-xs text-text-muted">{t("or")}</span>
            <div className="h-px flex-1 bg-border-muted" />
          </div>
        </>
      )}

      {/* Magic link */}
      {sent ? (
        <div role="status" className="space-y-3 text-center">
          <p className="text-sm text-text-secondary">
            {(() => {
              const [before, after] = t("Check your email: we sent a sign-in link to {email}.").split("{email}");
              return (
                <>
                  {before}
                  <strong className="text-text-primary">{email}</strong>
                  {after}
                </>
              );
            })()}
          </p>
          <p className="text-xs text-text-muted">
            {t("It may take a minute. Check your spam folder if you don't see it.")}
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="text-xs font-medium text-accent hover:underline"
          >
            {t("Use a different email")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleMagicLink} className="space-y-3" noValidate={false}>
          <label htmlFor="login-email" className="block text-xs font-medium text-text-secondary">
            {t("Email address")}
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "login-error" : undefined}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted shadow-sm outline-none transition-colors duration-100 focus:border-accent focus:ring-1 focus:ring-accent"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[var(--radius-sm)] bg-accent px-4 py-2.5 text-sm font-medium text-text-inverse transition-colors duration-100 hover:bg-accent-hover disabled:opacity-50"
          >
            {loading ? t("Sending...") : t("Send magic link")}
          </button>
          {error && (
            <p id="login-error" role="alert" className="text-xs text-error">
              {error}
            </p>
          )}
          <p className="mt-2 text-center text-xs leading-relaxed text-text-muted">
            {t("We'll email you a link to sign in. No password needed.")}
          </p>
        </form>
      )}

      {/* Dev login — only visible in development */}
      {showDevLogin && (
        <div className="mt-4 border-t border-border-muted pt-4">
          <form onSubmit={handleDevLogin}>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-[var(--radius-sm)] border border-dashed border-accent/40 bg-accent-light px-4 py-2.5 text-sm font-medium text-accent transition-colors duration-100 hover:bg-accent/10 disabled:opacity-50"
            >
              {t("Dev login (skip email)")}
            </button>
            <p className="mt-1.5 text-center text-[11px] text-text-muted">
              {t("Development only: signs in instantly with the email above (or {email})", { email: "dev@example.com" })}
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
