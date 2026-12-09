"use client";

import Link from "next/link";
import { useState, useCallback, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { saveVisualTemplate } from "@/lib/templates/save-action";
import { assignBrandKit } from "@/lib/brand-kit/actions";
import { ExportModal } from "@/components/export/export-modal";
import { documentToJsx } from "./visual/visual-to-jsx";
import { generatePlainText } from "@/lib/export/html-export";
import type { EmailDocument } from "./visual/types";
import { useT } from "@/lib/i18n/client";

interface BrandKitOption {
  id: string;
  name: string;
  primaryColor: string | null;
  secondaryColor: string | null;
  fontFamily: string | null;
  logoUrl: string | null;
}

const VisualEditor = dynamic(
  () => import("./visual/visual-editor").then((m) => ({ default: m.VisualEditor })),
  { ssr: false, loading: () => <EditorLoading /> }
);

const CodeViewer = dynamic(
  () => import("./code-viewer").then((m) => ({ default: m.CodeViewer })),
  { ssr: false, loading: () => <CodeLoading /> }
);

type CenterTab = "visual" | "preview" | "jsx" | "html" | "text";

interface TemplateEditorProps {
  templateId: string;
  templateName: string;
  initialVisualJson?: EmailDocument | null;
  initialCode?: string;
  brandKits?: BrandKitOption[];
  initialBrandKitId?: string | null;
}

function EditorLoading() {
  const t = useT();
  return <div className="flex h-full items-center justify-center text-sm text-text-muted">{t("Loading editor...")}</div>;
}

function CodeLoading() {
  const t = useT();
  return <div className="flex h-full items-center justify-center bg-[#1E1E1E] text-xs text-[#A3A3A3]">{t("Loading...")}</div>;
}

const DEFAULT_DOCUMENT: EmailDocument = {
  settings: { width: 600, backgroundColor: "#FAFAF8", fontFamily: "Arial, sans-serif" },
  blocks: [],
};

export function TemplateEditor({
  templateId,
  templateName,
  initialVisualJson,
  brandKits = [],
  initialBrandKitId,
}: TemplateEditorProps) {
  const t = useT();
  const [selectedBrandKitId, setSelectedBrandKitId] = useState<string | null>(initialBrandKitId ?? null);
  const activeBrandKit = brandKits.find((k) => k.id === selectedBrandKitId) ?? null;
  const [centerTab, setCenterTab] = useState<CenterTab>("visual");
  const [exportOpen, setExportOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"saved" | "unsaved" | "saving" | "error">("saved");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [compileError, setCompileError] = useState<string | null>(null);

  // Output state
  const [jsx, setJsx] = useState(() => (initialVisualJson ? documentToJsx(initialVisualJson) : ""));
  const [html, setHtml] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [compiling, setCompiling] = useState(false);

  const docRef = useRef<EmailDocument>(initialVisualJson ?? DEFAULT_DOCUMENT);
  const lastSavedRef = useRef<string>(JSON.stringify(initialVisualJson));
  const compileTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Outputs are only built for the tab on screen. These remember which
  // version of the document each one was last built from.
  const compiledRef = useRef<string | null>(null);
  const jsxDocRef = useRef<EmailDocument | null>(initialVisualJson);
  const compileAbort = useRef<AbortController | null>(null);
  const centerTabRef = useRef<CenterTab>("visual");

  const compile = useCallback(async (doc: EmailDocument) => {
    const serialized = JSON.stringify(doc);
    if (serialized === compiledRef.current) return;
    // A newer edit makes the request in flight useless
    compileAbort.current?.abort();
    const controller = new AbortController();
    compileAbort.current = controller;
    setCompiling(true);
    try {
      const res = await fetch("/api/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ document: doc }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setCompileError(t("Your session has expired. Sign in again to keep working."));
      } else if (data.html) {
        compiledRef.current = serialized;
        setHtml(data.html);
        setText(generatePlainText(data.html));
        setCompileError(null);
      } else {
        setCompileError(data.error ?? t("The preview could not be updated."));
      }
    } catch {
      if (controller.signal.aborted) return;
      setCompileError(t("The preview could not be updated. Check your connection."));
    }
    finally {
      if (compileAbort.current === controller) {
        compileAbort.current = null;
        setCompiling(false);
      }
    }
  }, [t]);

  // Brings the outputs of the given tab up to date with the document
  const refreshOutputs = useCallback((tab: CenterTab, delay: number) => {
    const doc = docRef.current;
    if (tab === "jsx" && jsxDocRef.current !== doc) {
      jsxDocRef.current = doc;
      setJsx(documentToJsx(doc));
    }
    if (tab === "preview" || tab === "html" || tab === "text") {
      if (compileTimer.current) clearTimeout(compileTimer.current);
      compileTimer.current = setTimeout(() => compile(doc), delay);
    }
  }, [compile]);

  const selectTab = useCallback((tab: CenterTab) => {
    centerTabRef.current = tab;
    setCenterTab(tab);
    refreshOutputs(tab, 0);
  }, [refreshOutputs]);

  const handleSave = useCallback(async (doc?: EmailDocument) => {
    const saveDoc = doc ?? docRef.current;
    const serialized = JSON.stringify(saveDoc);
    if (serialized === lastSavedRef.current) return;
    if (saveTimer.current) { clearTimeout(saveTimer.current); saveTimer.current = null; }
    setSaveStatus("saving");
    try {
      const result = await saveVisualTemplate(templateId, saveDoc);
      if (result.error) { setSaveStatus("error"); setSaveError(result.error); }
      else { lastSavedRef.current = serialized; setSaveStatus("saved"); setSaveError(null); }
    } catch {
      // A redirect to the login page also lands here
      setSaveStatus("error");
      setSaveError(t("Could not save. Your session may have expired: sign in again in another tab, then retry."));
    }
  }, [templateId, t]);

  const handleDocumentChange = useCallback((doc: EmailDocument) => {
    docRef.current = doc;
    const serialized = JSON.stringify(doc);
    if (serialized !== lastSavedRef.current) setSaveStatus("unsaved");
    refreshOutputs(centerTabRef.current, 500);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => handleSave(doc), 3000);
  }, [refreshOutputs, handleSave]);

  // Leaving the editor: save pending changes instead of dropping them
  const handleSaveRef = useRef(handleSave);
  useEffect(() => { handleSaveRef.current = handleSave; }, [handleSave]);
  useEffect(() => {
    return () => {
      if (compileTimer.current) clearTimeout(compileTimer.current);
      compileAbort.current?.abort();
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
        void handleSaveRef.current(docRef.current);
      }
    };
  }, []);

  // Closing or reloading the tab with unsaved changes: ask first
  useEffect(() => {
    function onBeforeUnload(e: BeforeUnloadEvent) {
      if (JSON.stringify(docRef.current) !== lastSavedRef.current) e.preventDefault();
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSave]);

  const TABS: { id: CenterTab; label: string }[] = [
    { id: "visual", label: "Visual" },
    { id: "preview", label: t("Preview") },
    { id: "jsx", label: "React JSX" },
    { id: "html", label: "HTML" },
    { id: "text", label: t("Plain Text") },
  ];

  return (
    <div className="flex h-full w-full flex-col">
      {/* The editor needs room: on small screens, say so instead of a broken layout */}
      <div role="note" className="border-b border-border bg-warning-light px-4 py-2 text-xs text-warning lg:hidden">
        {t("The editor is designed for screens at least 1024 px wide. On a small screen you can still preview and export, but editing works best on a desktop.")}
      </div>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2">
        <div className="flex items-center gap-3">
          <Link href="/templates" aria-label={t("Back to templates")} className="flex items-center rounded-[var(--radius-sm)] border border-border p-1.5 text-text-muted transition-colors hover:text-text-primary">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </Link>
          <h1 className="text-[15px] font-semibold text-text-primary">{templateName}</h1>
          <div role="status" className="flex items-center gap-2">
            <SaveStatusBadge status={saveStatus} />
            {saveStatus === "error" && saveError && (
              <span className="max-w-[320px] truncate text-[11px] text-error" title={saveError}>{saveError}</span>
            )}
          </div>
          {saveStatus === "error" && (
            <button onClick={() => handleSave()} className="text-[11px] font-medium text-accent hover:underline">{t("Retry")}</button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Center tabs */}
          <div role="tablist" aria-label={t("Editor views")} className="flex rounded-[var(--radius-sm)] border border-border">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={centerTab === tab.id}
                onClick={() => selectTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  centerTab === tab.id
                    ? "bg-accent-light text-accent"
                    : "text-text-muted hover:text-text-secondary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Brand Kit selector */}
          {brandKits.length > 0 && (
            <div className="flex items-center gap-1.5">
              {activeBrandKit && (
                <div className="flex gap-0.5">
                  <div className="h-4 w-4 rounded-sm border border-border" style={{ backgroundColor: activeBrandKit.primaryColor ?? "#ccc" }} />
                  <div className="h-4 w-4 rounded-sm border border-border" style={{ backgroundColor: activeBrandKit.secondaryColor ?? "#ccc" }} />
                </div>
              )}
              <select
                aria-label={t("Brand kit")}
                value={selectedBrandKitId ?? ""}
                onChange={async (e) => {
                  const kitId = e.target.value || null;
                  setSelectedBrandKitId(kitId);
                  try {
                    const result = await assignBrandKit(templateId, kitId);
                    if (result?.error) { setSaveStatus("error"); setSaveError(result.error); }
                  } catch {
                    setSaveStatus("error");
                    setSaveError(t("Could not change the brand kit. Your session may have expired."));
                  }
                }}
                className="rounded-[var(--radius-sm)] border border-border bg-transparent px-2 py-1.5 text-xs text-text-secondary"
              >
                <option value="">{t("No brand kit")}</option>
                {brandKits.map((k) => (
                  <option key={k.id} value={k.id}>{k.name}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={async () => {
              // Export reads the saved version: save pending changes first
              await handleSave();
              setExportOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-border-muted hover:text-text-primary"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
            {t("Export")}
          </button>

          <button
            onClick={() => handleSave()}
            disabled={saveStatus === "saving" || saveStatus === "saved"}
            className="flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-accent px-3 py-1.5 text-xs font-semibold text-text-inverse transition-colors hover:bg-accent-hover disabled:opacity-50"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
            </svg>
            {t("Save")}
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Visual editor (always mounted, hidden when not active) */}
        <div className={`flex flex-1 overflow-hidden ${centerTab !== "visual" ? "hidden" : ""}`}>
          <VisualEditor
            initialDocument={initialVisualJson ?? DEFAULT_DOCUMENT}
            onDocumentChange={handleDocumentChange}
            brandKit={activeBrandKit}
            active={centerTab === "visual" && !exportOpen}
          />
        </div>

        {/* Preview — rendered HTML in iframe */}
        {centerTab === "preview" && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2">
              <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
              </svg>
              <span className="text-xs font-medium text-text-secondary">{t("Email Preview")}</span>
              {compiling && <span className="ml-auto text-[10px] text-text-muted">{t("Compiling...")}</span>}
            </div>
            {compileError && (
              <p role="alert" className="border-b border-border bg-error-light px-4 py-2 text-xs text-error">
                {compileError} {html && t("Showing the last version that worked.")}
              </p>
            )}
            <div className="flex-1 overflow-auto bg-[#F0F0EE] p-8">
              {html ? (
                <iframe
                  srcDoc={html}
                  title={t("Email Preview")}
                  className="mx-auto block w-[600px] border-0 bg-white shadow-md"
                  style={{ minHeight: "100%" }}
                  sandbox=""
                  onLoad={(e) => {
                    const iframe = e.currentTarget;
                    try {
                      const h = iframe.contentDocument?.body?.scrollHeight;
                      if (h) iframe.style.height = `${h}px`;
                    } catch { /* */ }
                  }}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-text-muted">
                  {compiling ? t("Compiling...") : t("Add blocks to see a preview")}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Code views */}
        {centerTab === "jsx" && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[#333] bg-[#1E1E1E] px-4 py-2">
              <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
              </svg>
              <span className="font-mono text-xs text-[#CCC]">{t("Generated React Email JSX")}</span>
              {compiling && <span className="ml-auto text-[10px] text-[#A3A3A3]">{t("Compiling...")}</span>}
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <CodeViewer value={jsx} language="typescript" />
            </div>
          </div>
        )}

        {centerTab === "html" && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[#333] bg-[#1E1E1E] px-4 py-2">
              <span className="font-mono text-xs text-[#CCC]">{t("Compiled HTML output")}</span>
              {compiling && <span className="ml-auto text-[10px] text-[#A3A3A3]">{t("Compiling...")}</span>}
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <CodeViewer value={html ?? (compiling ? t("Compiling...") : t("No HTML yet. Add blocks to generate."))} language="html" />
            </div>
          </div>
        )}

        {centerTab === "text" && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[#333] bg-[#1E1E1E] px-4 py-2">
              <span className="font-mono text-xs text-[#CCC]">{t("Plain text version")}</span>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <CodeViewer value={text || t("No text content yet.")} language="plaintext" />
            </div>
          </div>
        )}
      </div>

      <ExportModal templateId={templateId} templateName={templateName} open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}

function SaveStatusBadge({ status }: { status: "saved" | "unsaved" | "saving" | "error" }) {
  const t = useT();
  const config = {
    saved: { bg: "bg-success-light", text: "text-success", label: t("Saved") },
    unsaved: { bg: "bg-warning-light", text: "text-[#A16207]", label: t("Unsaved") },
    saving: { bg: "bg-info-light", text: "text-info", label: t("Saving...") },
    error: { bg: "bg-error-light", text: "text-error", label: t("Save failed") },
  }[status];
  return (
    <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${config.bg} ${config.text}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {config.label}
    </span>
  );
}
