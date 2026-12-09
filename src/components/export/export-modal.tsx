"use client";

import { useState } from "react";
import { exportHtml, sendTestEmail } from "@/lib/export/export-actions";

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
  const [tab, setTab] = useState<ExportTab>("download");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!open) return null;

  async function handleDownloadHtml() {
    setLoading(true);
    setError(null);
    const result = await exportHtml(templateId);
    if (result.error) {
      setError(result.error);
    } else if (result.html) {
      downloadFile(
        result.html,
        `${slugify(result.name ?? templateName)}.html`,
        "text/html"
      );
      setSuccess("HTML downloaded");
    }
    setLoading(false);
  }

  async function handleDownloadText() {
    setLoading(true);
    setError(null);
    const result = await exportHtml(templateId);
    if (result.error) {
      setError(result.error);
    } else if (result.text) {
      downloadFile(
        result.text,
        `${slugify(result.name ?? templateName)}.txt`,
        "text/plain"
      );
      setSuccess("Text version downloaded");
    }
    setLoading(false);
  }

  async function handleSendTest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    const result = await sendTestEmail(templateId);
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(`Test email sent to ${result.sentTo}`);
    }
    setLoading(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="w-full max-w-md rounded-[var(--radius-md)] border border-border bg-surface shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold text-text-primary">
            Export — {templateName}
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border px-5">
          {(
            [
              { id: "download", label: "Download", icon: "↓" },
              { id: "test-email", label: "Send test", icon: "✉" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setError(null); setSuccess(null); }}
              className={`flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                tab === t.id
                  ? "border-accent text-accent"
                  : "border-transparent text-text-muted hover:text-text-secondary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-5">
          {tab === "download" && (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-text-secondary">
                Download your email template as a file.
              </p>
              <button
                onClick={handleDownloadHtml}
                disabled={loading}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-border p-3 text-left transition-colors hover:bg-border-muted disabled:opacity-50"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">HTML file</p>
                  <p className="text-xs text-text-muted">Ready to use in any email platform</p>
                </div>
                <svg className="h-5 w-5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </button>
              <button
                onClick={handleDownloadText}
                disabled={loading}
                className="flex w-full items-center justify-between rounded-[var(--radius-sm)] border border-border p-3 text-left transition-colors hover:bg-border-muted disabled:opacity-50"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">Plain text version</p>
                  <p className="text-xs text-text-muted">For email clients that don&apos;t support HTML</p>
                </div>
                <svg className="h-5 w-5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </button>
            </div>
          )}

          {tab === "test-email" && (
            <form onSubmit={handleSendTest} className="flex flex-col gap-3">
              <p className="text-sm text-text-secondary">
                Send a test email to your account address to preview how it
                looks in a real inbox. Limited to 20 per day.
              </p>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-[var(--radius-sm)] bg-accent py-2.5 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send test email"}
              </button>
            </form>
          )}

          {/* Status messages */}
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
    </div>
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
