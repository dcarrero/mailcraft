"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTemplate } from "@/lib/templates/save-action";
import { Modal } from "@/components/ui/modal";
import { useT } from "@/lib/i18n/client";

interface NewTemplateButtonProps {
  disabled: boolean;
  /** Shown next to the disabled button, e.g. the plan limit. */
  disabledReason?: string;
}

export function NewTemplateButton({ disabled, disabledReason }: NewTemplateButtonProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const t = useT();

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await createTemplate(name.trim());
      if (result.error) {
        setError(result.error);
        setLoading(false);
      } else if (result.templateId) {
        router.push(`/templates/${result.templateId}/edit`);
      }
    } catch {
      setError(t("Could not create the template. Your session may have expired: reload the page and sign in again."));
      setLoading(false);
    }
  }

  if (disabled) {
    return (
      <div className="flex flex-col items-end gap-1">
        <button
          disabled
          aria-describedby="new-template-limit"
          className="flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-text-inverse opacity-50"
        >
          <PlusIcon />
          {t("New template")}
        </button>
        {disabledReason && (
          <p id="new-template-limit" className="text-xs text-text-muted">{disabledReason}</p>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover"
      >
        <PlusIcon />
        {t("New template")}
      </button>

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setName("");
          setError(null);
        }}
        title={t("New template")}
        className="max-w-sm"
      >
        <form onSubmit={handleCreate} className="space-y-4 p-5">
          <label htmlFor="new-template-name" className="block text-xs font-medium text-text-secondary">
            {t("Template name")}
          </label>
          <input
            id="new-template-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("Template name")}
            autoFocus
            className="w-full rounded-[var(--radius-sm)] border border-border px-3 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-accent focus:ring-1 focus:ring-accent"
          />
          {error && (
            <p role="alert" className="text-xs text-error">{error}</p>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setName("");
                setError(null);
              }}
              className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium text-text-secondary hover:bg-border-muted"
            >
              {t("Cancel")}
            </button>
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className="rounded-[var(--radius-sm)] bg-accent px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
            >
              {loading ? t("Creating...") : t("Create")}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}

function PlusIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
