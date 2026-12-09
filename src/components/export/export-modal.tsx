"use client";

import { useState } from "react";
import { exportHtml, sendTestEmail } from "@/lib/export/export-actions";
import { Modal } from "@/components/ui/modal";
import { useT } from "@/lib/i18n/client";

type ExportTab = "download" | "test-email";

interface ExportModalProps {
  templateId: string;
  templateName: string;
  open: boolean;
  onClose: () => void;
}

export function ExportModal({
  templateId,
  templateName,
  open,
  onClose,
}: ExportModalProps) {
  const t = useT();
  const [tab, setTab] = useState<ExportTab>("download");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleDownloadHtml() {
    setLoading(true);
    setError(null);
    const result = await exportHtml(templateId).catch(() => ({ error: t("Export failed. Your session may have expired: reload the page.") } as Awaited<ReturnType<typeof exportHtml>>));
    if (result.error) {
      setError(result.error);
    } else if (result.html) {
      downloadFile(
        result.html,
        `${slugify(result.name ?? templateName)}.html`,
        "text/html"
      );
      setSuccess(t("HTML downloaded"));
    }
    setLoading(false);
  }

  async function handleDownloadText() {
    setLoading(true);
    setError(null);
    const result = await exportHtml(templateId).catch(() => ({ error: t("Export failed. Your session may have expired: reload the page.") } as Awaited<ReturnType<typeof exportHtml>>));
    if (result.error) {
      setError(result.error);
    } else if (result.text) {
      downloadFile(
        result.text,
        `${slugify(result.name ?? templateName)}.txt`,
        "text/plain"
      );
      setSuccess(t("Text version downloaded"));
    }
    setLoading(false);
  }

  async function handleSendTest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    const result = await sendTestEmail(templateId).catch(() => ({ error: t("Could not send. Your session may have expired: reload the page.") } as Awaited<ReturnType<typeof sendTestEmail>>));
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(t("Test email sent to {email}", { email: result.sentTo ?? "" }));
    }
    setLoading(false);
  }

  return (
    <Modal open={open} onClose={onClose} title={t("Export — {name}", { name: templateName })}>
        {/* Tabs */}
        <div role="tablist" aria-label={t("Export options")} className="flex border-b border-border px-5">
          {(
            [
              { id: "download", label: t("Download"), icon: "↓" },
              { id: "test-email", label: t("Send test"), icon: "✉" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`export-tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls="export-panel"
              onClick={() => { setTab(item.id); setError(null); setSuccess(null); }}
              className={`flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                tab === item.id
                  ? "border-accent text-accent"
                  : "border-transparent text-text-muted hover:text-text-secondary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div id="export-panel" role="tabpanel" aria-labelledby={`export-tab-${tab}`} className="p-5">
          {tab === "download" && (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-text-secondary">
                {t("Download your email template as a file.")}
              </p>
              <button
                onClick={handleDownloadHtml}
                disabled={loading}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-border p-3 text-left transition-colors hover:bg-border-muted disabled:opacity-50"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">{t("HTML file")}</p>
                  <p className="text-xs text-text-muted">{t("Ready to use in any email platform")}</p>
                </div>
                <svg aria-hidden="true" className="h-5 w-5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </button>
              <button
                onClick={handleDownloadText}
                disabled={loading}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-border p-3 text-left transition-colors hover:bg-border-muted disabled:opacity-50"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">{t("Plain text version")}</p>
                  <p className="text-xs text-text-muted">{t("For email clients that don't support HTML")}</p>
                </div>
                <svg aria-hidden="true" className="h-5 w-5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </button>
            </div>
          )}

          {tab === "test-email" && (
            <form onSubmit={handleSendTest} className="flex flex-col gap-3">
              <p className="text-sm text-text-secondary">
                {t("Send a test email to your account address to preview how it looks in a real inbox. Daily limits apply.")}
              </p>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-[var(--radius-sm)] bg-accent py-2.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
              >
                {loading ? t("Sending...") : t("Send test email")}
              </button>
            </form>
          )}

          {/* Status messages */}
          <div role="status" aria-live="polite">
            {error && (
              <p className="mt-3 rounded-[var(--radius-sm)] bg-error-light px-3 py-2 text-xs text-error">
                {error}
              </p>
            )}
            {success && (
              <p className="mt-3 rounded-[var(--radius-sm)] bg-success-light px-3 py-2 text-xs text-success">
                {success}
              </p>
            )}
          </div>
        </div>
    </Modal>
  );
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
