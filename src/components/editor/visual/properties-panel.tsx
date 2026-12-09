"use client";

import { useId } from "react";
import { useT } from "@/lib/i18n/client";
import { msg, type T } from "@/lib/i18n/translate";

import {
  EmailBlock,
  HeaderBlock,
  FooterBlock,
  SocialBlock,
  blockTypeName,
} from "./types";

// ─── Types ──────────────────────────────────────────

interface PropertiesPanelProps {
  block: EmailBlock | null;
  breadcrumb?: string[] | null;
  onUpdate: (updates: Partial<EmailBlock>) => void;
  onClose: () => void;
}

interface LinkItem {
  label: string;
  url: string;
}

interface SocialLinkItem {
  platform: string;
  url: string;
}

// ─── Main Component ─────────────────────────────────

export function PropertiesPanel({ block, breadcrumb, onUpdate, onClose }: PropertiesPanelProps) {
  const t = useT();
  if (!block) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center border-l border-border bg-surface p-6 text-center">
        <p className="text-sm text-text-muted">{t("Select a block to edit its properties")}</p>
      </div>
    );
  }


  return (
    <div className="flex h-full w-full flex-col border-l border-border bg-surface">
      {/* Header */}
      <div className="flex flex-col border-b border-border">
        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <h2 className="text-[13px] font-semibold text-text-primary">
              {t("{type} Block", { type: t(blockTypeName(block.type)) })}
            </h2>
          </div>
          <button onClick={onClose} aria-label={t("Close properties")} className="flex h-7 w-7 items-center justify-center rounded text-text-muted hover:text-text-primary">
            <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        {breadcrumb && breadcrumb.length > 1 && (
          <div className="flex items-center gap-1 border-t border-border/50 bg-surface px-4 py-1.5">
            {breadcrumb.map((seg, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && (
                  <svg className="h-2.5 w-2.5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                )}
                <span className={`text-[10px] capitalize ${i === breadcrumb.length - 1 ? "font-semibold text-accent" : "text-text-muted"}`}>
                  {t(blockTypeName(seg))}
                </span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Properties */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {renderBlockProperties(block, onUpdate, t)}
        </div>
      </div>
    </div>
  );
}

// ─── Block Property Renderers ───────────────────────

function renderBlockProperties(
  block: EmailBlock,
  onUpdate: (updates: Partial<EmailBlock>) => void,
  t: T
) {
  switch (block.type) {
    // ── Text ──────────────────────────────────────
    case "text":
      return (
        <>
          <PropSection label={t("Content")}>
            <textarea
              aria-label={t("Content")}
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={4}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
            />
          </PropSection>
          <PropSection label={t("Typography")}>
            <PropRow>
              <PropInputUnit label={t("Size")} value={block.fontSize ?? 16} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 16 })} />
              <PropSelect label={t("Weight")} value={block.fontWeight ?? "normal"} options={["normal", "500", "600", "bold"]}
                optionLabels={[t("normal"), "500", "600", t("bold")]} onChange={(v) => onUpdate({ fontWeight: v })} />
            </PropRow>
            <PropRow>
              <PropColor label={t("Color")} value={block.color ?? "#4B4B4B"} onChange={(v) => onUpdate({ color: v })} />
              <PropInput label={t("Line H.")} value={block.lineHeight ?? 1.6} onChange={(v) => onUpdate({ lineHeight: Number(v) })} />
            </PropRow>
            <PropRow>
              <PropSelect
                label={t("Font")}
                value={block.fontFamily ?? "Instrument Sans"}
                options={["Instrument Sans", "Instrument Serif", "Georgia", "Arial", "Helvetica", "Verdana", "Geist Mono"]}
                onChange={(v) => onUpdate({ fontFamily: v })}
              />
            </PropRow>
            <PropRow>
              <PropInputUnit label={t("Spacing")} value={block.letterSpacing ?? 0} units={["px"]} onChange={(v) => onUpdate({ letterSpacing: typeof v === "number" ? v : 0 })} />
              <PropSelect
                label={t("Decoration")}
                value={block.textDecoration ?? "none"}
                options={["none", "underline", "line-through"]}
                optionLabels={[t("none"), t("underline"), t("line-through")]}
                onChange={(v) => onUpdate({ textDecoration: v as "none" | "underline" | "line-through" })}
              />
            </PropRow>
          </PropSection>
          <AlignmentSection block={block} onUpdate={onUpdate} />
        </>
      );

    // ── Heading ───────────────────────────────────
    case "heading":
      return (
        <>
          <PropSection label={t("Content")}>
            <input
              type="text"
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
            />
          </PropSection>
          <PropSection label={t("Level")}>
            <div className="flex gap-1">
              {([1, 2, 3] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => onUpdate({ level: l })}
                  className={`flex-1 rounded-[var(--radius-sm)] py-1 text-xs font-medium ${
                    block.level === l ? "bg-accent-light text-accent" : "border border-border text-text-muted"
                  }`}
                >
                  H{l}
                </button>
              ))}
            </div>
          </PropSection>
          <PropSection label={t("Style")}>
            <PropColor label={t("Color")} value={block.color ?? "#1A1A1A"} onChange={(v) => onUpdate({ color: v })} />
            <PropSelect
              label={t("Font")}
              value={block.fontFamily ?? "Instrument Serif"}
              options={["Instrument Serif", "Instrument Sans", "Georgia", "Arial", "Helvetica"]}
              onChange={(v) => onUpdate({ fontFamily: v })}
            />
          </PropSection>
        </>
      );

    // ── Link ──────────────────────────────────────
    case "link":
      return (
        <>
          <PropSection label={t("Content")}>
            <PropInput label={t("Text")} value={block.text} onChange={(v) => onUpdate({ text: String(v) })} />
            <PropInput label={t("URL")} value={block.href} onChange={(v) => onUpdate({ href: String(v) })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Color")} value={block.color ?? "#B8401F"} onChange={(v) => onUpdate({ color: v })} />
              <PropInputUnit label={t("Size")} value={block.fontSize ?? 14} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 14 })} />
            </PropRow>
            <PropToggle
              label={t("Underline")}
              value={block.underline ?? true}
              onChange={(v) => onUpdate({ underline: v })}
            />
          </PropSection>
        </>
      );

    // ── List ──────────────────────────────────────
    case "list":
      return (
        <>
          <PropSection label={t("List Type")}>
            <PropSelect
              label={t("Type")}
              value={block.listType}
              options={["unordered", "ordered"]}
              optionLabels={[t("unordered"), t("ordered")]}
              onChange={(v) => onUpdate({ listType: v as "ordered" | "unordered" })}
            />
          </PropSection>
          <PropSection label={t("Items")}>
            <ItemListEditor
              items={block.items}
              onChange={(items) => onUpdate({ items })}
              placeholder={t("List item...")}
            />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropInputUnit label={t("Size")} value={block.fontSize ?? 14} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 14 })} />
              <PropColor label={t("Color")} value={block.color ?? "#4B4B4B"} onChange={(v) => onUpdate({ color: v })} />
            </PropRow>
          </PropSection>
        </>
      );

    // ── Markdown ──────────────────────────────────
    case "markdown":
      return (
        <PropSection label={t("Markdown Content")}>
          <textarea
              aria-label={t("Markdown Content")}
            value={block.content}
            onChange={(e) => onUpdate({ content: e.target.value })}
            rows={8}
            placeholder={t("Write markdown here...")}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 font-mono text-xs text-text-primary outline-none focus:border-accent"
          />
        </PropSection>
      );

    // ── Code Block ────────────────────────────────
    case "codeblock":
      return (
        <>
          <PropSection label={t("Code language")}>
            <PropSelect
              label={t("Code language")}
              value={block.language ?? "javascript"}
              options={[
                "javascript",
                "typescript",
                "html",
                "css",
                "python",
                "json",
                "bash",
                "sql",
                "go",
                "rust",
                "ruby",
                "php",
                "java",
                "yaml",
                "markdown",
                "plaintext",
              ]}
              onChange={(v) => onUpdate({ language: v })}
            />
          </PropSection>
          <PropSection label={t("Code")}>
            <textarea
              aria-label={t("Code")}
              value={block.code}
              onChange={(e) => onUpdate({ code: e.target.value })}
              rows={8}
              spellCheck={false}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 font-mono text-xs text-text-primary outline-none focus:border-accent"
            />
          </PropSection>
        </>
      );

    // ── Image ─────────────────────────────────────
    case "image":
      return (
        <>
          <PropSection label={t("Image")}>
            <PropInput label={t("URL")} value={block.src} onChange={(v) => onUpdate({ src: String(v) })} />
            <PropInput label={t("Alt text")} value={block.alt} onChange={(v) => onUpdate({ alt: String(v) })} />
          </PropSection>
          <PropSection label={t("Size")}>
            <PropRow>
              <PropInputUnit
                label={t("Width")}
                value={block.width}
                units={["px", "%"]}
                allowAuto
                onChange={(v) => onUpdate({ width: v as number | string | undefined })}
              />
              <PropInputUnit
                label={t("Height")}
                value={block.height}
                units={["px", "%"]}
                allowAuto
                onChange={(v) => onUpdate({ height: v as number | string | undefined })}
              />
            </PropRow>
          </PropSection>
          <PropSection label={t("Style")}>
            <PropInputUnit
              label={t("Radius")}
              value={block.borderRadius ?? 0}
              units={["px"]}
              onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 0 })}
            />
          </PropSection>
          <PropSection label={t("Link")}>
            <PropInput label={t("URL")} value={block.href ?? ""} onChange={(v) => onUpdate({ href: String(v) })} />
          </PropSection>
        </>
      );

    // ── Button ────────────────────────────────────
    case "button":
      return (
        <>
          <PropSection label={t("Content")}>
            <PropInput label={t("Text")} value={block.text} onChange={(v) => onUpdate({ text: String(v) })} />
            <PropInput label={t("URL")} value={block.href} onChange={(v) => onUpdate({ href: String(v) })} />
          </PropSection>
          <PropSection label={t("Colors")}>
            <PropRow>
              <PropColor label={t("Background")} value={block.backgroundColor ?? "#B8401F"} onChange={(v) => onUpdate({ backgroundColor: v })} />
              <PropColor label={t("Text")} value={block.color ?? "#FFFFFF"} onChange={(v) => onUpdate({ color: v })} />
            </PropRow>
          </PropSection>
          <PropSection label={t("Dimensions")}>
            <PropRow>
              <PropInputUnit label={t("Radius")} value={block.borderRadius ?? 6} units={["px"]} onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 6 })} />
              <PropInputUnit label={t("Font Size")} value={block.fontSize ?? 14} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 14 })} />
            </PropRow>
            <PropRow>
              <PropInputUnit label={t("Pad X")} value={block.paddingX ?? 28} units={["px"]} onChange={(v) => onUpdate({ paddingX: typeof v === "number" ? v : 28 })} />
              <PropInputUnit label={t("Pad Y")} value={block.paddingY ?? 12} units={["px"]} onChange={(v) => onUpdate({ paddingY: typeof v === "number" ? v : 12 })} />
            </PropRow>
            <PropSelect
              label={t("Width")}
              value={block.width ?? "auto"}
              options={["auto", "full"]}
              optionLabels={[t("auto"), t("full")]}
              onChange={(v) => onUpdate({ width: v as "auto" | "full" })}
            />
          </PropSection>
          <PropSection label={t("Border")}>
            <PropRow>
              <PropInputUnit label={t("Width")} value={block.borderWidth ?? 0} units={["px"]} onChange={(v) => onUpdate({ borderWidth: typeof v === "number" ? v : 0 })} />
              <PropColor label={t("Color")} value={block.borderColor ?? "#E5E5E3"} onChange={(v) => onUpdate({ borderColor: v })} />
            </PropRow>
          </PropSection>
          <AlignmentSection block={block} onUpdate={onUpdate} />
        </>
      );

    // ── Divider ───────────────────────────────────
    case "divider":
      return (
        <PropSection label={t("Style")}>
          <PropRow>
            <PropColor label={t("Color")} value={block.color ?? "#E5E5E3"} onChange={(v) => onUpdate({ color: v })} />
            <PropInputUnit label={t("Thickness")} value={block.thickness ?? 1} units={["px"]} onChange={(v) => onUpdate({ thickness: typeof v === "number" ? v : 1 })} />
          </PropRow>
        </PropSection>
      );

    // ── Spacer ────────────────────────────────────
    case "spacer":
      return (
        <PropSection label={t("Height")}>
          <PropInputUnit label={t("Height")} value={block.height} units={["px"]} onChange={(v) => onUpdate({ height: typeof v === "number" ? v : 24 })} />
        </PropSection>
      );

    // ── Columns ───────────────────────────────────
    case "columns":
      return (
        <>
          <PropSection label={t("Layout")}>
            <PropInputUnit label={t("Gap")} value={block.gap ?? 16} units={["px"]} onChange={(v) => onUpdate({ gap: typeof v === "number" ? v : 16 })} />
            <PropRow>
              {([2, 3, 4] as const).map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    const cols = Array.from({ length: n }, (_, i) => ({
                      width: `${Math.round(100 / n)}%`,
                      blocks: block.columns[i]?.blocks ?? [],
                    }));
                    onUpdate({ columns: cols });
                  }}
                  className={`flex-1 rounded-[var(--radius-sm)] py-1 text-xs font-medium ${
                    block.columns.length === n
                      ? "bg-accent-light text-accent"
                      : "border border-border text-text-muted hover:bg-border-muted"
                  }`}
                >
                  {t("{count} col", { count: n })}
                </button>
              ))}
            </PropRow>
          </PropSection>
          {block.columns.map((col, colIdx) => (
            <PropSection key={colIdx} label={t("Column {number} ({width})", { number: colIdx + 1, width: col.width })}>
              <PropInput
                label={t("Width")}
                value={col.width}
                onChange={(v) => {
                  const cols = [...block.columns];
                  cols[colIdx] = { ...cols[colIdx], width: String(v) };
                  onUpdate({ columns: cols });
                }}
              />
              <div className="flex flex-col gap-1">
                {col.blocks.length === 0 ? (
                  <p className="text-[10px] text-text-muted">{t("Empty — add blocks from sidebar or canvas")}</p>
                ) : (
                  col.blocks.map((child) => (
                    <div
                      key={child.id}
                      className="flex items-center justify-between rounded-[var(--radius-sm)] bg-border-muted/50 px-2 py-1"
                    >
                      <span className="text-[11px] font-medium capitalize text-text-secondary">
                        {t(blockTypeName(child.type))}
                      </span>
                      <span className="text-[10px] text-text-muted">
                        {child.type === "text" ? (child.content?.slice(0, 20) + "...") : ""}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </PropSection>
          ))}
        </>
      );

    // ── Container ─────────────────────────────────
    case "container":
      return (
        <>
          <PropSection label={t("Padding")}>
            <PropInput
              label={t("Padding")}
              value={block.styles?.padding ?? "16px"}
              placeholder={t("e.g. 16px or 16px 32px")}
              onChange={(v) => onUpdate({ styles: { ...block.styles, padding: String(v) } })}
            />
          </PropSection>
          <PropSection label={t("Background")}>
            <PropColor
              label={t("Color")}
              value={block.styles?.backgroundColor ?? "#FFFFFF"}
              onChange={(v) => onUpdate({ styles: { ...block.styles, backgroundColor: v } })}
            />
          </PropSection>
          <PropSection label={t("Border")}>
            <PropInputUnit
              label={t("Radius")}
              value={block.styles?.borderRadius ?? 0}
              units={["px"]}
              onChange={(v) => onUpdate({ styles: { ...block.styles, borderRadius: typeof v === "number" ? v : 0 } })}
            />
          </PropSection>
        </>
      );

    // ── Header ────────────────────────────────────
    case "header":
      return <HeaderProperties block={block} onUpdate={onUpdate} />;

    // ── Footer ────────────────────────────────────
    case "footer":
      return <FooterProperties block={block} onUpdate={onUpdate} />;

    // ── Social ────────────────────────────────────
    case "social":
      return <SocialProperties block={block} onUpdate={onUpdate} />;

    // ── Preview ───────────────────────────────────
    case "preview":
      return (
        <PropSection label={t("Preview Text")}>
          <input
            type="text"
            value={block.text}
            onChange={(e) => onUpdate({ text: e.target.value })}
            placeholder={t("Text shown in inbox preview...")}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
          />
          <p className="text-[10px] text-text-muted">
            {t("Shown in email client previews before opening.")}
          </p>
        </PropSection>
      );

    // ── Table ────────────────────────────────────
    case "table": {
      const colCount = block.headers.length;

      // Sync: add/remove a column updates headers + all rows + widths
      const addColumn = () => {
        const headers = [...block.headers, `Col ${colCount + 1}`];
        const rows = block.rows.map((r) => [...r, ""]);
        const columnWidths = [...(block.columnWidths ?? []), ""];
        onUpdate({ headers, rows, columnWidths });
      };
      const removeColumn = (ci: number) => {
        if (colCount <= 1) return;
        const headers = block.headers.filter((_, i) => i !== ci);
        const rows = block.rows.map((r) => r.filter((_, i) => i !== ci));
        const columnWidths = (block.columnWidths ?? []).filter((_, i) => i !== ci);
        onUpdate({ headers, rows, columnWidths });
      };
      const updateHeader = (ci: number, value: string) => {
        const headers = block.headers.map((h, i) => i === ci ? value : h);
        onUpdate({ headers });
      };
      const updateWidth = (ci: number, value: string) => {
        const columnWidths = [...(block.columnWidths ?? block.headers.map(() => ""))];
        columnWidths[ci] = value;
        onUpdate({ columnWidths });
      };

      return (
        <>
          <PropSection label={t("Columns")}>
            <div className="flex flex-col gap-1.5">
              {block.headers.map((h, ci) => (
                <div key={ci} className="flex items-center gap-1">
                  <input
                    type="text"
                    value={h}
                    placeholder={t("Column {number}", { number: ci + 1 })}
                    onChange={(e) => updateHeader(ci, e.target.value)}
                    className="flex-1 rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
                  />
                  <input
                    type="text"
                    value={(block.columnWidths ?? [])[ci] ?? ""}
                    placeholder="auto"
                    onChange={(e) => updateWidth(ci, e.target.value)}
                    className="w-14 rounded-[var(--radius-sm)] border border-border bg-bg px-1.5 py-1 text-center text-[10px] text-text-muted outline-none focus:border-accent"
                    title={t("Width (e.g. 40%, 100px, auto)")}
                  />
                  <button
                    onClick={() => removeColumn(ci)}
                    disabled={colCount <= 1}
                    className="rounded p-0.5 text-text-muted hover:text-error disabled:opacity-20"
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </button>
                </div>
              ))}
              <button
                onClick={addColumn}
                className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent"
              >
                {t("+ Add column")}
              </button>
            </div>
            <div className="text-[10px] text-text-muted">{t("Name | Width (%, px, or auto)")}</div>
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Header Bg")} value={block.headerBg ?? "#1A1A1A"} onChange={(v) => onUpdate({ headerBg: v })} />
              <PropColor label={t("Header Text")} value={block.headerColor ?? "#FFFFFF"} onChange={(v) => onUpdate({ headerColor: v })} />
            </PropRow>
            <PropRow>
              <PropColor label={t("Border")} value={block.borderColor ?? "#E5E5E3"} onChange={(v) => onUpdate({ borderColor: v })} />
              <PropInputUnit label={t("Font Size")} value={block.fontSize ?? 13} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 13 })} />
            </PropRow>
            <PropToggle label={t("Striped rows")} value={block.striped ?? true} onChange={(v) => onUpdate({ striped: v })} />
          </PropSection>
          <PropSection label={t("Rows ({count})", { count: block.rows.length })}>
            {block.rows.map((row, ri) => (
              <div key={ri} className="flex flex-col gap-1 rounded-[var(--radius-sm)] border border-border-muted p-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-text-muted">{t("Row {number}", { number: ri + 1 })}</span>
                  <button
                    onClick={() => onUpdate({ rows: block.rows.filter((_, i) => i !== ri) })}
                    className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-error"
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </button>
                </div>
                {Array.from({ length: colCount }, (_, ci) => (
                  <input
                    key={ci}
                    type="text"
                    value={row[ci] ?? ""}
                    placeholder={block.headers[ci] ?? t("Col {number}", { number: ci + 1 })}
                    onChange={(e) => {
                      const rows = block.rows.map((r, i) => {
                        if (i !== ri) return r;
                        const newRow = [...r];
                        while (newRow.length < colCount) newRow.push("");
                        newRow[ci] = e.target.value;
                        return newRow;
                      });
                      onUpdate({ rows });
                    }}
                    className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
                  />
                ))}
              </div>
            ))}
            <button
              onClick={() => onUpdate({ rows: [...block.rows, Array(colCount).fill("")] })}
              className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent"
            >
              {t("+ Add row")}
            </button>
          </PropSection>
        </>
      );
    }

    // ── Quote ────────────────────────────────────
    case "quote":
      return (
        <>
          <PropSection label={t("Content")}>
            <textarea
              aria-label={t("Content")}
              value={block.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              rows={3}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
            />
          </PropSection>
          <PropSection label={t("Attribution")}>
            <PropInput label={t("Author")} value={block.author ?? ""} onChange={(v) => onUpdate({ author: String(v) })} />
            <PropInput label={t("Role")} value={block.role ?? ""} onChange={(v) => onUpdate({ role: String(v) })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Accent")} value={block.accentColor ?? "#B8401F"} onChange={(v) => onUpdate({ accentColor: v })} />
              <PropInputUnit label={t("Font Size")} value={block.fontSize ?? 16} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 16 })} />
            </PropRow>
          </PropSection>
        </>
      );

    // ── Video ────────────────────────────────────
    case "video":
      return (
        <>
          <PropSection label={t("Video")}>
            <PropInput label={t("Video URL")} value={block.videoUrl} onChange={(v) => onUpdate({ videoUrl: String(v) })} />
            <PropInput label={t("Thumbnail URL")} value={block.thumbnailUrl} onChange={(v) => onUpdate({ thumbnailUrl: String(v) })} />
            <PropInput label={t("Alt text")} value={block.alt ?? ""} onChange={(v) => onUpdate({ alt: String(v) })} />
          </PropSection>
          <PropSection label={t("Size")}>
            <PropRow>
              <PropInputUnit label={t("Width")} value={block.width ?? 600} units={["px"]} onChange={(v) => onUpdate({ width: typeof v === "number" ? v : 600 })} />
              <PropInputUnit label={t("Radius")} value={block.borderRadius ?? 8} units={["px"]} onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 8 })} />
            </PropRow>
          </PropSection>
        </>
      );

    // ── Card ─────────────────────────────────────
    case "card":
      return (
        <>
          <PropSection label={t("Content")}>
            <PropInput label={t("Title")} value={block.title} onChange={(v) => onUpdate({ title: String(v) })} />
            <textarea
              aria-label={t("Description")}
              value={block.description ?? ""}
              onChange={(e) => onUpdate({ description: e.target.value })}
              rows={2}
              placeholder={t("Card description...")}
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
            />
          </PropSection>
          <PropSection label={t("Image")}>
            <PropInput label={t("Image URL")} value={block.imageSrc ?? ""} onChange={(v) => onUpdate({ imageSrc: String(v) })} />
            <PropInputUnit label={t("Image Height")} value={block.imageHeight ?? 180} units={["px"]} onChange={(v) => onUpdate({ imageHeight: typeof v === "number" ? v : 180 })} />
          </PropSection>
          <PropSection label={t("Button")}>
            <PropInput label={t("Text")} value={block.buttonText ?? ""} onChange={(v) => onUpdate({ buttonText: String(v) })} />
            <PropInput label={t("URL")} value={block.buttonUrl ?? ""} onChange={(v) => onUpdate({ buttonUrl: String(v) })} />
            <PropColor label={t("Color")} value={block.buttonColor ?? "#B8401F"} onChange={(v) => onUpdate({ buttonColor: v })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropInputUnit label={t("Radius")} value={block.borderRadius ?? 8} units={["px"]} onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 8 })} />
          </PropSection>
        </>
      );

    // ── Hero ─────────────────────────────────────
    case "hero":
      return (
        <>
          <PropSection label={t("Content")}>
            <PropInput label={t("Title")} value={block.title} onChange={(v) => onUpdate({ title: String(v) })} />
            <PropInput label={t("Subtitle")} value={block.subtitle ?? ""} onChange={(v) => onUpdate({ subtitle: String(v) })} />
          </PropSection>
          <PropSection label={t("Button")}>
            <PropInput label={t("Text")} value={block.buttonText ?? ""} onChange={(v) => onUpdate({ buttonText: String(v) })} />
            <PropInput label={t("URL")} value={block.buttonUrl ?? ""} onChange={(v) => onUpdate({ buttonUrl: String(v) })} />
            <PropColor label={t("Color")} value={block.buttonColor ?? "#B8401F"} onChange={(v) => onUpdate({ buttonColor: v })} />
          </PropSection>
          <PropSection label={t("Background")}>
            <PropInput label={t("Image URL")} value={block.imageSrc ?? ""} onChange={(v) => onUpdate({ imageSrc: String(v) })} />
            <PropRow>
              <PropColor label={t("Overlay")} value={block.overlayColor ?? "#000000"} onChange={(v) => onUpdate({ overlayColor: v })} />
              <PropColor label={t("Text")} value={block.textColor ?? "#FFFFFF"} onChange={(v) => onUpdate({ textColor: v })} />
            </PropRow>
          </PropSection>
          <PropSection label={t("Size")}>
            <PropInputUnit label={t("Height")} value={block.height ?? 300} units={["px"]} onChange={(v) => onUpdate({ height: typeof v === "number" ? v : 300 })} />
          </PropSection>
        </>
      );

    // ── Signature ────────────────────────────────
    case "signature":
      return (
        <>
          <PropSection label={t("Person")}>
            <PropInput label={t("Name")} value={block.name} onChange={(v) => onUpdate({ name: String(v) })} />
            <PropInput label={t("Role")} value={block.role ?? ""} onChange={(v) => onUpdate({ role: String(v) })} />
            <PropInput label={t("Company")} value={block.company ?? ""} onChange={(v) => onUpdate({ company: String(v) })} />
          </PropSection>
          <PropSection label={t("Contact")}>
            <PropInput label={t("Email")} value={block.email ?? ""} onChange={(v) => onUpdate({ email: String(v) })} />
            <PropInput label={t("Phone")} value={block.phone ?? ""} onChange={(v) => onUpdate({ phone: String(v) })} />
            <PropInput label={t("Website")} value={block.websiteUrl ?? ""} onChange={(v) => onUpdate({ websiteUrl: String(v) })} />
          </PropSection>
          <PropSection label={t("Photo")}>
            <PropInput label={t("Photo URL")} value={block.photoUrl ?? ""} onChange={(v) => onUpdate({ photoUrl: String(v) })} />
          </PropSection>
        </>
      );

    // ── Menu ─────────────────────────────────────
    case "menu":
      return (
        <>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropInputUnit label={t("Font Size")} value={block.fontSize ?? 13} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 13 })} />
              <PropColor label={t("Color")} value={block.color ?? "#4B4B4B"} onChange={(v) => onUpdate({ color: v })} />
            </PropRow>
            <PropInput label={t("Separator")} value={block.separator ?? "·"} onChange={(v) => onUpdate({ separator: String(v) })} />
          </PropSection>
          <PropSection label={t("Links")}>
            <LinkListEditor
              links={block.items}
              onChange={(items) => onUpdate({ items })}
            />
          </PropSection>
        </>
      );

    // ── Countdown ─────────────────────────────────
    case "countdown":
      return (
        <>
          <PropSection label={t("Target")}>
            <PropInput label={t("Date")} value={block.targetDate} placeholder="2026-12-31" onChange={(v) => onUpdate({ targetDate: String(v) })} />
            <PropInput label={t("Label")} value={block.label ?? ""} onChange={(v) => onUpdate({ label: String(v) })} />
          </PropSection>
          <PropSection label={t("Colors")}>
            <PropRow>
              <PropColor label={t("Background")} value={block.backgroundColor ?? "#1A1A1A"} onChange={(v) => onUpdate({ backgroundColor: v })} />
              <PropColor label={t("Text")} value={block.textColor ?? "#FFFFFF"} onChange={(v) => onUpdate({ textColor: v })} />
            </PropRow>
          </PropSection>
        </>
      );

    // ── Rating ──────────────────────────────────
    case "rating":
      return (
        <>
          <PropSection label={t("Rating")}>
            <PropRow>
              <PropInput label={t("Value")} value={block.value} onChange={(v) => onUpdate({ value: Math.min(block.maxStars ?? 5, Math.max(0, Number(v) || 0)) })} />
              <PropInput label={t("Max Stars")} value={block.maxStars ?? 5} onChange={(v) => onUpdate({ maxStars: Number(v) || 5 })} />
            </PropRow>
            <PropInput label={t("Label")} value={block.label ?? ""} onChange={(v) => onUpdate({ label: String(v) })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Star Color")} value={block.starColor ?? "#F59E0B"} onChange={(v) => onUpdate({ starColor: v })} />
              <PropInputUnit label={t("Size")} value={block.size ?? 24} units={["px"]} onChange={(v) => onUpdate({ size: typeof v === "number" ? v : 24 })} />
            </PropRow>
          </PropSection>
        </>
      );

    // ── Progress ─────────────────────────────────
    case "progress":
      return (
        <>
          <PropSection label={t("Progress")}>
            <PropInput label={t("Value (%)")} value={block.value} onChange={(v) => onUpdate({ value: Math.min(100, Math.max(0, Number(v) || 0)) })} />
            <PropInput label={t("Label")} value={block.label ?? ""} onChange={(v) => onUpdate({ label: String(v) })} />
            <PropToggle label={t("Show percentage")} value={block.showPercent ?? true} onChange={(v) => onUpdate({ showPercent: v })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Bar")} value={block.barColor ?? "#B8401F"} onChange={(v) => onUpdate({ barColor: v })} />
              <PropColor label={t("Track")} value={block.backgroundColor ?? "#E5E5E3"} onChange={(v) => onUpdate({ backgroundColor: v })} />
            </PropRow>
            <PropInputUnit label={t("Height")} value={block.height ?? 8} units={["px"]} onChange={(v) => onUpdate({ height: typeof v === "number" ? v : 8 })} />
          </PropSection>
        </>
      );

    // ── Badge ────────────────────────────────────
    case "badge":
      return (
        <>
          <PropSection label={t("Content")}>
            <PropInput label={t("Text")} value={block.text} onChange={(v) => onUpdate({ text: String(v) })} />
          </PropSection>
          <PropSection label={t("Style")}>
            <PropRow>
              <PropColor label={t("Background")} value={block.backgroundColor ?? "#B8401F"} onChange={(v) => onUpdate({ backgroundColor: v })} />
              <PropColor label={t("Text")} value={block.textColor ?? "#FFFFFF"} onChange={(v) => onUpdate({ textColor: v })} />
            </PropRow>
            <PropRow>
              <PropInputUnit label={t("Font Size")} value={block.fontSize ?? 11} units={["px"]} onChange={(v) => onUpdate({ fontSize: typeof v === "number" ? v : 11 })} />
              <PropInputUnit label={t("Radius")} value={block.borderRadius ?? 4} units={["px"]} onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 4 })} />
            </PropRow>
          </PropSection>
          <AlignmentSection block={block} onUpdate={onUpdate} />
        </>
      );

    // ── Accordion ────────────────────────────────
    case "accordion":
      return (
        <>
          <PropSection label={t("Style")}>
            <PropColor label={t("Accent")} value={block.accentColor ?? "#B8401F"} onChange={(v) => onUpdate({ accentColor: v })} />
          </PropSection>
          <PropSection label={t("Items")}>
            {block.items.map((item, i) => (
              <div key={i} className="flex flex-col gap-1 rounded-[var(--radius-sm)] border border-border-muted p-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-text-muted">{t("Item {number}", { number: i + 1 })}</span>
                  <button type="button" aria-label={t("Remove item {number}", { number: i + 1 })} onClick={() => { const items = block.items.filter((_, j) => j !== i); onUpdate({ items }); }} className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-error">
                    <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </button>
                </div>
                <input type="text" aria-label={t("Question {number}", { number: i + 1 })} value={item.title} placeholder={t("Question...")} onChange={(e) => { const items = [...block.items]; items[i] = { ...items[i], title: e.target.value }; onUpdate({ items }); }} className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs font-medium text-text-primary outline-none focus:border-accent" />
                <textarea aria-label={t("Answer {number}", { number: i + 1 })} value={item.content} placeholder={t("Answer...")} rows={2} onChange={(e) => { const items = [...block.items]; items[i] = { ...items[i], content: e.target.value }; onUpdate({ items }); }} className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent" />
              </div>
            ))}
            <button onClick={() => onUpdate({ items: [...block.items, { title: "", content: "" }] })} className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent">{t("+ Add item")}</button>
          </PropSection>
        </>
      );

    // ── Map ──────────────────────────────────────
    case "map":
      return (
        <>
          <PropSection label={t("Location")}>
            <PropInput label={t("Address")} value={block.address} onChange={(v) => onUpdate({ address: String(v) })} />
            <PropInput label={t("Zoom")} value={block.zoom ?? 14} onChange={(v) => onUpdate({ zoom: Number(v) || 14 })} />
          </PropSection>
          <PropSection label={t("Size")}>
            <PropRow>
              <PropInputUnit label={t("Width")} value={block.width ?? 600} units={["px"]} onChange={(v) => onUpdate({ width: typeof v === "number" ? v : 600 })} />
              <PropInputUnit label={t("Height")} value={block.height ?? 200} units={["px"]} onChange={(v) => onUpdate({ height: typeof v === "number" ? v : 200 })} />
            </PropRow>
            <PropInputUnit label={t("Radius")} value={block.borderRadius ?? 8} units={["px"]} onChange={(v) => onUpdate({ borderRadius: typeof v === "number" ? v : 8 })} />
          </PropSection>
        </>
      );

    // ── Raw HTML ─────────────────────────────────
    case "rawhtml":
      return (
        <PropSection label={t("HTML Code")}>
          <textarea
              aria-label={t("HTML Code")}
            value={block.html}
            onChange={(e) => onUpdate({ html: e.target.value })}
            rows={10}
            spellCheck={false}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 font-mono text-xs text-text-primary outline-none focus:border-accent"
          />
          <p className="text-[10px] text-text-muted">
            {t("Rendered as-is in the email. Use valid HTML.")}
          </p>
        </PropSection>
      );

    default:
      return <p className="text-xs text-text-muted">{t("No editable properties")}</p>;
  }
}

// ─── Compound Block Property Components ─────────────

const HEADER_PRESETS = [
  { value: "logo-centered", label: msg("Logo Centered") },
  { value: "logo-nav", label: msg("Logo + Nav") },
  { value: "logo-cta", label: msg("Logo + CTA") },
  { value: "banner", label: msg("Banner") },
  { value: "minimal-text", label: msg("Minimal Text") },
  { value: "two-row", label: msg("Two Row") },
  { value: "logo-social", label: msg("Logo + Social") },
  { value: "full-banner", label: msg("Full Image Banner") },
  { value: "gradient-hero", label: msg("Gradient Hero") },
  { value: "left-aligned", label: msg("Left Aligned") },
  { value: "dark", label: msg("Dark Header") },
  { value: "split", label: msg("Split (Logo | Title)") },
];

function HeaderProperties({
  block,
  onUpdate,
}: {
  block: HeaderBlock;
  onUpdate: (updates: Partial<EmailBlock>) => void;
}) {
  const t = useT();
  return (
    <>
      <PropSection label={t("Preset")}>
        <PropSelect
          label={t("Layout")}
          value={block.preset ?? "logo-centered"}
          options={HEADER_PRESETS.map((p) => p.value)}
          optionLabels={HEADER_PRESETS.map((p) => t(p.label))}
          onChange={(v) => onUpdate({ preset: v })}
        />
      </PropSection>
      <PropSection label={t("Logo")}>
        <PropInput label={t("Image URL")} value={block.logoSrc ?? ""} onChange={(v) => onUpdate({ logoSrc: String(v) })} />
        <PropInput label={t("Alt text")} value={block.logoAlt ?? ""} onChange={(v) => onUpdate({ logoAlt: String(v) })} />
      </PropSection>
      <PropSection label={t("Text")}>
        <PropInput label={t("Title")} value={block.title ?? ""} onChange={(v) => onUpdate({ title: String(v) })} />
        <PropInput label={t("Subtitle")} value={block.subtitle ?? ""} onChange={(v) => onUpdate({ subtitle: String(v) })} />
      </PropSection>
      <PropSection label={t("Style")}>
        <PropColor
          label={t("Background")}
          value={block.backgroundColor ?? "#FFFFFF"}
          onChange={(v) => onUpdate({ backgroundColor: v })}
        />
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-text-muted">{t("Alignment")}</span>
          <div className="flex gap-0.5">
            {(["left", "center", "right"] as const).map((a) => (
              <button
                key={a}
                onClick={() => onUpdate({ alignment: a })}
                className={`flex flex-1 items-center justify-center rounded-[var(--radius-sm)] py-1.5 text-[10px] capitalize ${
                  (block.alignment ?? "center") === a
                    ? "bg-accent-light text-accent"
                    : "border border-border text-text-muted"
                }`}
              >
                {t(ALIGN_NAMES[a])}
              </button>
            ))}
          </div>
        </div>
      </PropSection>
      <PropSection label={t("Navigation Links")}>
        <LinkListEditor
          links={block.navLinks ?? []}
          onChange={(navLinks) => onUpdate({ navLinks })}
        />
      </PropSection>
    </>
  );
}

const FOOTER_PRESETS = [
  { value: "minimal", label: msg("Minimal") },
  { value: "links-row", label: msg("Links Row") },
  { value: "social-links", label: msg("Social Links") },
  { value: "full-contact", label: msg("Full Contact") },
  { value: "two-column", label: msg("Two Column") },
  { value: "newsletter", label: msg("Newsletter") },
  { value: "dark", label: msg("Dark Footer") },
  { value: "centered-logo", label: msg("Centered Logo") },
  { value: "app-badges", label: msg("App Store Badges") },
  { value: "three-column", label: msg("Three Column") },
];

function FooterProperties({
  block,
  onUpdate,
}: {
  block: FooterBlock;
  onUpdate: (updates: Partial<EmailBlock>) => void;
}) {
  const t = useT();
  return (
    <>
      <PropSection label={t("Preset")}>
        <PropSelect
          label={t("Layout")}
          value={block.preset ?? "minimal"}
          options={FOOTER_PRESETS.map((p) => p.value)}
          optionLabels={FOOTER_PRESETS.map((p) => t(p.label))}
          onChange={(v) => onUpdate({ preset: v })}
        />
      </PropSection>
      <PropSection label={t("Company")}>
        <PropInput label={t("Name")} value={block.companyName ?? ""} onChange={(v) => onUpdate({ companyName: String(v) })} />
        <PropInput label={t("Address")} value={block.address ?? ""} onChange={(v) => onUpdate({ address: String(v) })} />
        <PropInput label={t("Copyright")} value={block.copyright ?? ""} onChange={(v) => onUpdate({ copyright: String(v) })} />
      </PropSection>
      <PropSection label={t("Content")}>
        <textarea
              aria-label={t("Content")}
          value={block.text ?? ""}
          onChange={(e) => onUpdate({ text: e.target.value })}
          rows={3}
          className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1.5 text-xs text-text-primary outline-none focus:border-accent"
        />
      </PropSection>
      <PropSection label={t("Unsubscribe")}>
        <PropInput label={t("URL")} value={block.unsubscribeUrl ?? ""} onChange={(v) => onUpdate({ unsubscribeUrl: String(v) })} />
      </PropSection>
      <PropSection label={t("Links")}>
        <LinkListEditor
          links={block.links ?? []}
          onChange={(links) => onUpdate({ links })}
        />
      </PropSection>
      <PropSection label={t("Social Links")}>
        <SocialLinkListEditor
          links={block.socialLinks ?? []}
          onChange={(socialLinks) => onUpdate({ socialLinks })}
        />
      </PropSection>
    </>
  );
}

const SOCIAL_PLATFORMS = [
  "twitter",
  "facebook",
  "instagram",
  "linkedin",
  "youtube",
  "tiktok",
  "github",
  "dribbble",
  "behance",
  "pinterest",
  "threads",
  "mastodon",
  "bluesky",
  "discord",
  "slack",
  "whatsapp",
  "telegram",
];

function SocialProperties({
  block,
  onUpdate,
}: {
  block: SocialBlock;
  onUpdate: (updates: Partial<EmailBlock>) => void;
}) {
  const t = useT();
  return (
    <>
      <PropSection label={t("Icon Style")}>
        <PropSelect
          label={t("Style")}
          value={block.iconStyle ?? "circle"}
          options={["circle", "square", "plain"]}
          optionLabels={[t("circle"), t("square"), t("plain")]}
          onChange={(v) => onUpdate({ iconStyle: v as "circle" | "square" | "plain" })}
        />
      </PropSection>
      <PropSection label={t("Appearance")}>
        <PropRow>
          <PropInputUnit label={t("Size")} value={block.iconSize ?? 32} units={["px"]} onChange={(v) => onUpdate({ iconSize: typeof v === "number" ? v : 32 })} />
          <PropInputUnit label={t("Spacing")} value={block.spacing ?? 8} units={["px"]} onChange={(v) => onUpdate({ spacing: typeof v === "number" ? v : 8 })} />
        </PropRow>
        <PropColor label={t("Color")} value={block.iconColor ?? "#4B4B4B"} onChange={(v) => onUpdate({ iconColor: v })} />
      </PropSection>
      <PropSection label={t("Platforms")}>
        <SocialLinkListEditor
          links={block.links}
          onChange={(links) => onUpdate({ links })}
          availablePlatforms={SOCIAL_PLATFORMS}
        />
      </PropSection>
    </>
  );
}

// ─── Primitive Helpers ──────────────────────────────

// Visible focus for composite fields whose inner input hides its outline
const FOCUS_RING = "focus-within:ring-2 focus-within:ring-accent";

function PropSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
        {label}
      </h3>
      {children}
    </div>
  );
}

function PropRow({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-2">{children}</div>;
}

function PropInput({
  label,
  value,
  suffix,
  placeholder,
  onChange,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  placeholder?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-1 flex-col gap-1">
      {label && <label htmlFor={id} className="text-[11px] text-text-muted">{label}</label>}
      <div className={`flex items-center rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 ${FOCUS_RING}`}>
        <input
          id={id}
          aria-label={label ? undefined : placeholder}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-xs text-text-primary outline-none placeholder:text-text-muted"
        />
        {suffix && <span className="text-[11px] text-text-muted">{suffix}</span>}
      </div>
    </div>
  );
}

/** Input with unit selector dropdown (px / % / auto) */
function PropInputUnit({
  label,
  value,
  units = ["px", "%"],
  allowAuto = false,
  onChange,
}: {
  label: string;
  value: number | string | undefined;
  units?: string[];
  allowAuto?: boolean;
  onChange: (v: number | string | undefined) => void;
}) {
  // Parse current value into number + unit
  const strVal = value != null ? String(value) : "";
  let numPart = "";
  let unitPart = "px";
  if (strVal === "" || strVal === "auto") {
    unitPart = "auto";
  } else if (strVal.endsWith("%")) {
    numPart = strVal.replace("%", "");
    unitPart = "%";
  } else {
    numPart = String(typeof value === "number" ? value : parseFloat(strVal) || "");
    unitPart = "px";
  }

  const t = useT();
  const allUnits = allowAuto ? ["auto", ...units] : units;
  const id = useId();

  const handleNumChange = (raw: string) => {
    const n = parseFloat(raw);
    if (unitPart === "auto" || isNaN(n)) {
      onChange(undefined);
    } else if (unitPart === "%") {
      onChange(`${n}%`);
    } else {
      onChange(n);
    }
  };

  const handleUnitChange = (newUnit: string) => {
    if (newUnit === "auto") {
      onChange(undefined);
    } else {
      const n = parseFloat(numPart) || 0;
      if (newUnit === "%") onChange(`${n}%`);
      else onChange(n);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-1">
      {label && <label htmlFor={id} className="text-[11px] text-text-muted">{label}</label>}
      <div className={`flex items-center rounded-[var(--radius-sm)] border border-border bg-bg ${FOCUS_RING}`}>
        {unitPart === "auto" ? (
          <span id={id} className="flex-1 px-2 py-1 text-xs text-text-muted italic">auto</span>
        ) : (
          <input
            id={id}
            type="text"
            value={numPart}
            placeholder="0"
            onChange={(e) => handleNumChange(e.target.value)}
            className="w-full flex-1 bg-transparent px-2 py-1 text-xs text-text-primary outline-none placeholder:text-text-muted"
          />
        )}
        <select
          aria-label={t("{label} unit", { label: label || t("Value") })}
          value={unitPart}
          onChange={(e) => handleUnitChange(e.target.value)}
          className="h-6 cursor-pointer border-l border-border bg-transparent px-1 text-[11px] text-text-muted outline-none"
        >
          {allUnits.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function PropSelect({
  label,
  value,
  options,
  optionLabels,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  optionLabels?: string[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-1 flex-col gap-1">
      {label && <label htmlFor={id} className="text-[11px] text-text-muted">{label}</label>}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary"
      >
        {/* A value set elsewhere (brand kit, imported template) stays visible */}
        {!options.includes(value) && <option value={value}>{value.split(",")[0]}</option>}
        {options.map((o, i) => (
          <option key={o} value={o}>
            {optionLabels ? optionLabels[i] : o}
          </option>
        ))}
      </select>
    </div>
  );
}

function PropColor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const t = useT();
  const id = useId();
  return (
    <div className="flex flex-1 flex-col gap-1">
      {label && <label htmlFor={id} className="text-[11px] text-text-muted">{label}</label>}
      <div className={`flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-bg px-1.5 py-0.5 ${FOCUS_RING}`}>
        <input
          type="color"
          aria-label={t("{label} picker", { label: label || t("Color") })}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-6 w-6 shrink-0 cursor-pointer rounded border-0 p-0"
        />
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent font-mono text-[11px] text-text-primary outline-none"
        />
      </div>
    </div>
  );
}

function PropToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between">
      <span id={id} className="text-[11px] text-text-muted">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-labelledby={id}
        onClick={() => onChange(!value)}
        className={`relative h-6 w-10 rounded-full transition-colors ${
          value ? "bg-accent" : "bg-[#8A8A87]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
            value ? "left-5" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

const ALIGN_NAMES = { left: msg("left"), center: msg("center"), right: msg("right") };
const ALIGN_ACTIONS = { left: msg("Align left"), center: msg("Align center"), right: msg("Align right") };

function AlignmentSection({ block, onUpdate }: { block: EmailBlock; onUpdate: (u: Partial<EmailBlock>) => void }) {
  const t = useT();
  const align = block.styles?.textAlign ?? "left";
  return (
    <PropSection label={t("Alignment")}>
      <div className="flex gap-0.5">
        {(["left", "center", "right"] as const).map((a) => (
          <button
            key={a}
            type="button"
            aria-label={t(ALIGN_ACTIONS[a])}
            aria-pressed={align === a}
            onClick={() => onUpdate({ styles: { ...block.styles, textAlign: a } })}
            className={`flex flex-1 items-center justify-center rounded-[var(--radius-sm)] py-1.5 ${
              align === a ? "bg-accent-light text-accent" : "border border-border text-text-muted"
            }`}
          >
            <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {a === "left" && <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="15" y2="12" /><line x1="3" y1="18" x2="18" y2="18" /></>}
              {a === "center" && <><line x1="3" y1="6" x2="21" y2="6" /><line x1="6" y1="12" x2="18" y2="12" /><line x1="4" y1="18" x2="20" y2="18" /></>}
              {a === "right" && <><line x1="3" y1="6" x2="21" y2="6" /><line x1="9" y1="12" x2="21" y2="12" /><line x1="6" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        ))}
      </div>
    </PropSection>
  );
}

// ─── List / Link Editors ────────────────────────────

function ItemListEditor({
  items,
  onChange,
  placeholder,
}: {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  const t = useT();
  const updateItem = (index: number, value: string) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const addItem = () => {
    onChange([...items, ""]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-1.5">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1">
          <input
            type="text"
            aria-label={t("Item {number}", { number: i + 1 })}
            value={item}
            placeholder={placeholder}
            onChange={(e) => updateItem(i, e.target.value)}
            className="flex-1 rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
          />
          <div className="flex gap-0.5">
            <button
              onClick={() => moveItem(i, -1)}
              disabled={i === 0}
              className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-text-primary disabled:opacity-30"
              title={t("Move up")}
              aria-label={t("Move item {number} up", { number: i + 1 })}
            >
              <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>
            <button
              onClick={() => moveItem(i, 1)}
              disabled={i === items.length - 1}
              className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-text-primary disabled:opacity-30"
              title={t("Move down")}
              aria-label={t("Move item {number} down", { number: i + 1 })}
            >
              <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <button
              onClick={() => removeItem(i)}
              className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-error"
              title={t("Remove")}
              aria-label={t("Remove item {number}", { number: i + 1 })}
            >
              <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={addItem}
        className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent"
      >
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        {t("Add item")}
      </button>
    </div>
  );
}

function LinkListEditor({
  links,
  onChange,
}: {
  links: LinkItem[];
  onChange: (links: LinkItem[]) => void;
}) {
  const t = useT();
  const updateLink = (index: number, field: keyof LinkItem, value: string) => {
    const next = [...links];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };

  const addLink = () => {
    onChange([...links, { label: "", url: "" }]);
  };

  const removeLink = (index: number) => {
    onChange(links.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-2">
      {links.map((link, i) => (
        <div key={i} className="flex flex-col gap-1 rounded-[var(--radius-sm)] border border-border-muted p-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-text-muted">{t("Link {number}", { number: i + 1 })}</span>
            <button
              onClick={() => removeLink(i)}
              className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-error"
              title={t("Remove")}
              aria-label={t("Remove item {number}", { number: i + 1 })}
            >
              <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <input
            type="text"
            value={link.label}
            placeholder={t("Label")}
            onChange={(e) => updateLink(i, "label", e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
          />
          <input
            type="text"
            value={link.url}
            placeholder="https://..."
            onChange={(e) => updateLink(i, "url", e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
          />
        </div>
      ))}
      <button
        onClick={addLink}
        className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent"
      >
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        {t("Add link")}
      </button>
    </div>
  );
}

function SocialLinkListEditor({
  links,
  onChange,
  availablePlatforms,
}: {
  links: SocialLinkItem[];
  onChange: (links: SocialLinkItem[]) => void;
  availablePlatforms?: string[];
}) {
  const t = useT();
  const platforms = availablePlatforms ?? SOCIAL_PLATFORMS;

  const updateLink = (index: number, field: keyof SocialLinkItem, value: string) => {
    const next = [...links];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };

  const addLink = () => {
    const usedPlatforms = new Set(links.map((l) => l.platform));
    const nextPlatform = platforms.find((p) => !usedPlatforms.has(p)) ?? platforms[0];
    onChange([...links, { platform: nextPlatform, url: "" }]);
  };

  const removeLink = (index: number) => {
    onChange(links.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-2">
      {links.map((link, i) => (
        <div key={i} className="flex flex-col gap-1 rounded-[var(--radius-sm)] border border-border-muted p-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium capitalize text-text-muted">{link.platform}</span>
            <button
              onClick={() => removeLink(i)}
              className="flex h-6 w-6 items-center justify-center rounded text-text-muted hover:text-error"
              title={t("Remove")}
              aria-label={t("Remove item {number}", { number: i + 1 })}
            >
              <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <select
            value={link.platform}
            onChange={(e) => updateLink(i, "platform", e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs capitalize text-text-primary outline-none"
          >
            {platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={link.url}
            placeholder="https://..."
            onChange={(e) => updateLink(i, "url", e.target.value)}
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-2 py-1 text-xs text-text-primary outline-none focus:border-accent"
          />
        </div>
      ))}
      <button
        onClick={addLink}
        className="flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-dashed border-border py-1 text-[10px] text-text-muted hover:border-accent hover:text-accent"
      >
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        {t("Add platform")}
      </button>
    </div>
  );
}
