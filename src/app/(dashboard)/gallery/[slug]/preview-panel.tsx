"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n/client";

export function PreviewPanel() {
  const t = useT();
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <div role="group" aria-label={t("Preview width")} className="flex gap-1">
      <button
        type="button"
        aria-pressed={mode === "desktop"}
        onClick={() => {
          setMode("desktop");
          const container = document.getElementById("preview-container");
          const iframe = container?.querySelector("iframe");
          if (iframe) iframe.style.width = "600px";
        }}
        className={`flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium transition-colors ${
          mode === "desktop"
            ? "bg-accent-light text-accent"
            : "text-text-muted hover:text-text-secondary"
        }`}
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
        {t("Desktop")}
      </button>
      <button
        type="button"
        aria-pressed={mode === "mobile"}
        onClick={() => {
          setMode("mobile");
          const container = document.getElementById("preview-container");
          const iframe = container?.querySelector("iframe");
          if (iframe) iframe.style.width = "375px";
        }}
        className={`flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium transition-colors ${
          mode === "mobile"
            ? "bg-accent-light text-accent"
            : "text-text-muted hover:text-text-secondary"
        }`}
      >
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M12 18h.01" />
        </svg>
        {t("Mobile")}
      </button>
    </div>
  );
}
