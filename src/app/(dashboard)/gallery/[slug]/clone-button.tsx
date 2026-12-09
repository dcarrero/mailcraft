"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cloneGalleryTemplate } from "@/lib/templates/actions";

interface CloneButtonProps {
  slug: string;
  name: string;
}

export function CloneButton({ slug, name }: CloneButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleClone() {
    setLoading(true);
    setError(null);
    try {
      const result = await cloneGalleryTemplate(slug);
      if (result.error) {
        setError(result.error);
      } else {
        router.push(`/templates/${result.templateId}/edit`);
      }
    } catch {
      setError("Something went wrong");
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
        {loading ? "Cloning..." : `Use this template`}
      </button>
      {error && (
        <p className="mt-1.5 text-center text-xs text-error">{error}</p>
      )}
    </div>
  );
}
