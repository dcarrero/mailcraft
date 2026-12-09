import Link from "next/link";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Page not found") };
}

export default async function NotFound() {
  const t = await getT();
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none flex min-h-screen items-center justify-center px-4">
      <div className="max-w-sm text-center">
        <p className="font-display text-[1.75rem] text-text-primary">
          Mail<span className="text-accent">Craft</span>
        </p>
        <h1 className="mt-4 text-lg font-semibold text-text-primary">{t("Page not found")}</h1>
        <p className="mt-2 text-sm text-text-secondary">
          {t("The page you are looking for does not exist or was moved.")}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-text-inverse hover:bg-accent-hover">
            {t("Go home")}
          </Link>
          <Link href="/gallery" className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-text-primary hover:bg-border-muted">
            {t("Browse templates")}
          </Link>
        </div>
      </div>
    </main>
  );
}
