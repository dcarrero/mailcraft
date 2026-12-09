"use client";

import { useRef, useEffect, useCallback } from "react";
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { javascript, jsxLanguage } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { autocompletion, CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import { bracketMatching, indentOnInput, syntaxHighlighting, defaultHighlightStyle } from "@codemirror/language";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { searchKeymap, highlightSelectionMatches } from "@codemirror/search";

const REACT_EMAIL_COMPONENTS = [
  "Html", "Head", "Body", "Container", "Section", "Row", "Column",
  "Text", "Heading", "Link", "Button", "Img", "Hr", "Preview",
  "Font", "Tailwind",
];

function reactEmailCompletions(context: CompletionContext): CompletionResult | null {
  const before = context.matchBefore(/<\w*/);
  if (!before) return null;
  // Only trigger after "<"
  if (before.from === before.to && !context.explicit) return null;
  const prefix = before.text.replace(/^</, "");
  return {
    from: before.from + 1, // after the "<"
    options: REACT_EMAIL_COMPONENTS
      .filter((c) => c.toLowerCase().startsWith(prefix.toLowerCase()))
      .map((comp) => ({
        label: comp,
        type: "class",
        detail: "React Email",
        apply: `${comp}>$\{}</${comp}>`,
      })),
  };
}

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  onSave?: () => void;
}

export function CodeEditor({ value, onChange, onSave }: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onSaveRef = useRef(onSave);
  useEffect(() => {
    onChangeRef.current = onChange;
    onSaveRef.current = onSave;
  });

  useEffect(() => {
    if (!containerRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        history(),
        bracketMatching(),
        closeBrackets(),
        indentOnInput(),
        highlightSelectionMatches(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        javascript({ jsx: true, typescript: true }),
        autocompletion({ override: [reactEmailCompletions] }),
        oneDark,
        keymap.of([
          ...defaultKeymap,
          ...historyKeymap,
          ...closeBracketsKeymap,
          ...searchKeymap,
          {
            key: "Mod-s",
            run: () => {
              onSaveRef.current?.();
              return true;
            },
          },
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
        EditorView.theme({
          "&": {
            height: "100%",
            fontSize: "13px",
            fontFamily: "'Geist Mono', ui-monospace, monospace",
          },
          ".cm-content": {
            padding: "16px 0",
            lineHeight: "20px",
          },
          ".cm-gutters": {
            backgroundColor: "#1E1E1E",
            borderRight: "1px solid #333",
          },
          ".cm-scroller": {
            overflow: "auto",
          },
        }),
        EditorState.tabSize.of(2),
        EditorView.lineWrapping,
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;
    return () => view.destroy();
    // Only create editor once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external value changes (e.g. when switching templates)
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
    <div
      ref={containerRef}
      className="h-full w-full overflow-hidden bg-[#282c34]"
    />
  );
}
