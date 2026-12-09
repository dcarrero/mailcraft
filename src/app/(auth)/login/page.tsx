import Link from "next/link";
import { connection } from "next/server";
import { LoginForm } from "./login-form";
import { isDevLoginEnabled } from "@/lib/auth/config";
import { getT } from "@/lib/i18n/server";
import { msg } from "@/lib/i18n/translate";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Sign in") };
}

const ERRORS: Record<string, string> = {
  Verification: msg("That sign-in link has expired or was already used. Ask for a new one."),
  OAuthAccountNotLinked: msg("This email is already linked to another sign-in method. Use the one you used before."),
  AccessDenied: msg("Access was denied. Try again or use another sign-in method."),
};
const DEFAULT_ERROR = msg("Something went wrong while signing in. Please try again in a few minutes.");

/** Only same-site paths, never "//host" or absolute URLs. */
function safeCallback(value: string | undefined): string {
  if (!value) return "/dashboard";
  try {
    const url = new URL(value, "http://local");
    if (url.origin !== "http://local") {
      // Absolute URL to this site (as the middleware sends it): keep the path
      return url.pathname.startsWith("//") ? "/dashboard" : url.pathname + url.search;
    }
    return value.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
  } catch {
    return "/dashboard";
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; callbackUrl?: string }>;
}) {
  // Rendered per request: OAuth buttons depend on runtime environment variables
  await connection();
  const { error, callbackUrl } = await searchParams;
  const t = await getT();
  const initialError = error ? t(ERRORS[error] ?? DEFAULT_ERROR) : null;
  const [acceptBefore, acceptMiddle, acceptAfter] = t("By signing in you accept the {terms} and the {privacy}.").split(
    /\{terms\}|\{privacy\}/
  );

  return (
    <main id="main" tabIndex={-1} className="focus:outline-none flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-accent">
            <svg
              width="20"
              height="20"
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
          <p className="font-display text-[1.75rem] text-text-primary">
            <Link href="/">MailCraft</Link>
          </p>
          <h1 className="mt-1 text-sm text-text-secondary">
            {t("Sign in to your account")}
          </h1>
        </div>

        <LoginForm
          showDevLogin={isDevLoginEnabled()}
          showGoogle={!!process.env.AUTH_GOOGLE_ID}
          showGithub={!!process.env.AUTH_GITHUB_ID}
          callbackUrl={safeCallback(callbackUrl)}
          initialError={initialError}
        />
        <p className="mt-6 text-center text-xs text-text-muted">
          {acceptBefore}
          <Link href="/terms" className="underline hover:text-text-secondary">{t("Terms")}</Link>
          {acceptMiddle}
          <Link href="/privacy" className="underline hover:text-text-secondary">{t("Privacy Policy")}</Link>
          {acceptAfter}
        </p>
      </div>
    </main>
  );
}
