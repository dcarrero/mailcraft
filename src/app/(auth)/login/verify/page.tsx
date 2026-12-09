import Link from "next/link";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Check your email") };
}

export default async function VerifyPage() {
  const t = await getT();
  const [before, after] = t("Nothing arrived? Check your spam folder or {link}.").split("{link}");
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-light">
          <svg
            className="h-6 w-6 text-accent"
            viewBox="0 0 16 16"
            fill="none"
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
        <h1 className="font-display text-[1.75rem] text-text-primary">
          {t("Check your email")}
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          {t("We sent you a sign-in link. Click the link in your email to continue.")}
        </p>
        <p className="mt-4 text-xs text-text-muted">
          {before}
          <Link href="/login" className="font-medium text-accent hover:underline">{t("try again")}</Link>
          {after}
        </p>
      </div>
    </main>
  );
}
