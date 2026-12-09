"use client";

import { useState } from "react";

type PreviewMode = "desktop" | "mobile" | "html";

interface PreviewPanelProps {
  html: string | null;
  error: string | null;
  compiling: boolean;
}

export function PreviewPanel({ html, error, compiling }: PreviewPanelProps) {
  const [mode, setMode] = useState<PreviewMode>("desktop");

  const iframeWidth = mode === "mobile" ? 375 : 600;

  return (
    <div className="flex h-full flex-col bg-border-muted">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
        <span className="text-[13px] font-semibold text-text-primary">
          Preview
          {compiling && (
            <span className="ml-2 text-[11px] font-normal text-text-muted">
              Compiling...
            </span>
          )}
        </span>
        <div className="flex gap-1">
          {(["desktop", "mobile", "html"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex items-center gap-1 rounded-[var(--radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-100 ${
                mode === m
                  ? "bg-accent-light text-accent"
                  : "text-text-muted hover:text-text-secondary"
              }`}
            >
              {m === "desktop" && <MonitorIcon />}
              {m === "mobile" && <PhoneIcon />}
              {m === "html" && <CodeIcon />}
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {error ? (
          <div className="flex h-full items-center justify-center">
            <div className="flex max-w-md flex-col items-center gap-4 rounded-[var(--radius-md)] border border-error-light bg-surface p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error-light">
                <svg
                  className="h-6 w-6 text-error"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-error">
                Compilation Error
              </h3>
              <p className="font-mono text-[13px] leading-relaxed text-text-secondary">
                {error}
              </p>
            </div>
          </div>
        ) : mode === "html" ? (
          <div className="mx-auto max-w-[700px] rounded-[var(--radius-sm)] bg-[#1E1E1E] p-4">
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#D4D4D4]">
              {html ?? ""}
            </pre>
          </div>
        ) : (
          <div className="flex justify-center">
            <iframe
              srcDoc={html ?? ""}
              title="Email Preview"
              className="block border-0 bg-white shadow-md transition-[width] duration-200"
              style={{ width: iframeWidth, minHeight: 600 }}
              sandbox=""
            />
          </div>
        )}
      </div>
    </div>
  );
}

function MonitorIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
