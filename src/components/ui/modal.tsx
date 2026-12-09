"use client";

import { useEffect, useId, useRef } from "react";
import { useT } from "@/lib/i18n/client";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Accessible modal built on the native <dialog>: focus is trapped inside,
 * Escape closes it, the rest of the page is inert, and focus returns to
 * the element that opened it.
 */
export function Modal({ open, onClose, title, children, className = "max-w-md" }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = useT();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // Click on the backdrop (outside the panel) closes it
        if (e.target === e.currentTarget) onClose();
      }}
      className={`m-auto w-full rounded-[var(--radius-md)] border border-border bg-surface p-0 text-text-primary shadow-lg backdrop:bg-black/30 ${className}`}
    >
      {open && (
        <div>
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 id={titleId} className="text-base font-semibold text-text-primary">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("Close")}
              className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-text-muted hover:bg-border-muted hover:text-text-primary"
            >
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
