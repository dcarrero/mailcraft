"use client";

import { useRef, useEffect, useState } from "react";
import { EditorView, lineNumbers } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { oneDark } from "@codemirror/theme-one-dark";
import { syntaxHighlighting, defaultHighlightStyle } from "@codemirror/language";
import { useT } from "@/lib/i18n/client";

function getLanguageExtension(language: "typescript" | "html" | "plaintext") {
  switch (language) {
    case "typescript":
      return javascript({ jsx: true, typescript: true });
    case "html":
      return html();
    case "plaintext":
      return [];
  }
}

interface CodeViewerProps {
  value: string;
  language: "typescript" | "html" | "plaintext";
}

export function CodeViewer({ value, language }: CodeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [copied, setCopied] = useState(false);
  const t = useT();

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  useEffect(() => {
    if (!containerRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        getLanguageExtension(language),
        oneDark,
        EditorState.readOnly.of(true),
        EditorView.editable.of(false),
        EditorView.theme({
          "&": {
            height: "100%",
            fontSize: "12px",
            fontFamily: "'Geist Mono', ui-monospace, monospace",
          },
          ".cm-content": {
            padding: "12px 0",
            lineHeight: "18px",
          },
          ".cm-gutters": {
            backgroundColor: "#1E1E1E",
            borderRight: "1px solid #333",
          },
          ".cm-scroller": {
            overflow: "auto",
          },
          ".cm-activeLine, .cm-activeLineGutter": {
            backgroundColor: "transparent",
          },
        }),
        EditorView.lineWrapping,
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;
    return () => view.destroy();
    // Recreate when language changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  // Sync value changes
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const currentDoc = view.state.doc.toString();
    if (value !== currentDoc) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div className="relative h-full w-full">
      <button
        onClick={handleCopy}
        className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-[var(--radius-sm)] bg-[#333] px-2 py-1 text-[11px] text-[#CCC] transition-colors hover:bg-[#444]"
      >
        {copied ? t("Copied!") : t("Copy")}
      </button>
      <div
        ref={containerRef}
        className="h-full w-full bg-[#282c34]"
      />
    </div>
  );
}
