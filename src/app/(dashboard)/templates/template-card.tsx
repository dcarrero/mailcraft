"use client";

import { useState } from "react";
import Link from "next/link";
import { LocalDateTime } from "@/components/ui/local-date-time";
import { useRouter } from "next/navigation";
import { deleteTemplate } from "@/lib/templates/save-action";
import { useT } from "@/lib/i18n/client";

interface TemplateCardProps {
  id: string;
  name: string;
  category?: string | null;
  description?: string | null;
  updatedAt: Date;
}

export function TemplateCard({ id, name, category, description, updatedAt }: TemplateCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const t = useT();

  async function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirming) {
      setConfirming(true);
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      const result = await deleteTemplate(id);
      if (result.error) setError(result.error);
      else router.refresh();
    } catch {
      setError(t("Could not delete. Your session may have expired: reload the page."));
    }
    setDeleting(false);
    setConfirming(false);
  }

  const [updatedBefore, updatedAfter = ""] = t("Updated {date}").split("{date}");

  return (
    <div className="group relative flex flex-col gap-3 rounded-[var(--radius-md)] border border-border bg-surface p-4 transition-shadow duration-200 hover:shadow-md">
      <Link href={`/templates/${id}/edit`} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-0 rounded-[var(--radius-md)]" />

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <h3 className="text-[15px] font-semibold text-text-primary group-hover:text-accent">
            <Link href={`/templates/${id}/edit`}>{name}</Link>
          </h3>
          {category && (
            <span className="text-xs capitalize text-text-muted">{category}</span>
          )}
        </div>
        <div className="flex gap-1">
          <Link
            href={`/templates/${id}/edit`}
            className="flex h-7 w-7 items-center justify-center rounded text-text-muted opacity-0 transition-all hover:bg-border-muted hover:text-text-primary focus-visible:opacity-100 group-focus-within:opacity-100 group-hover:opacity-100"
            title={t("Edit")}
            aria-label={t("Edit {name}", { name })}
          >
            <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </Link>
          <button
            onClick={handleDelete}
            onBlur={() => setConfirming(false)}
            disabled={deleting}
            aria-label={confirming ? t("Confirm: delete {name}", { name }) : t("Delete {name}", { name })}
            className={`flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-text-muted opacity-0 transition-all focus-visible:opacity-100 group-focus-within:opacity-100 group-hover:opacity-100 ${
              confirming
                ? "!opacity-100 bg-error-light text-error text-[11px] font-medium"
                : "hover:bg-border-muted hover:text-error"
            }`}
            title={t("Delete")}
          >
            {deleting ? (
              "..."
            ) : confirming ? (
              t("Delete?")
            ) : (
              <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="relative z-10 text-xs text-error">{error}</p>
      )}

      {description && (
        <p className="relative z-10 line-clamp-2 text-[13px] text-text-muted">{description}</p>
      )}

      <p className="relative z-10 mt-auto text-xs text-text-muted">
        {updatedBefore}<LocalDateTime value={updatedAt} />{updatedAfter}
      </p>
    </div>
  );
}
