"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cloneGalleryTemplate } from "@/lib/templates/actions";
import { useT } from "@/lib/i18n/client";

interface CloneButtonProps {
  slug: string;
  name: string;
}

export function CloneButton({ slug, name }: CloneButtonProps) {
  const t = useT();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleClone() {
    setLoading(true);
    setError(null);
    try {
      const result = await cloneGalleryTemplate(slug);
      // The server may send this message translated
      if (result.error === "You must be signed in" || result.error === t("You must be signed in")) {
        router.push(`/login?callbackUrl=${encodeURIComponent(`/gallery/${slug}`)}`);
      } else if (result.error) {
        setError(result.error);
      } else {
        router.push(`/templates/${result.templateId}/edit`);
      }
    } catch {
      setError(t("Something went wrong. Reload the page and try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleClone}
        disabled={loading}
        className="flex w-full items-center justify-center rounded-[var(--radius-sm)] bg-accent py-3 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
      >
        {loading ? t("Cloning...") : t("Use this template")}
      </button>
      {error && (
        <p role="alert" className="mt-1.5 text-center text-xs text-error">{error}</p>
      )}
    </div>
  );
}
