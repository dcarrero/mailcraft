"use client";

import { useState, memo } from "react";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { EmailBlock, BlockType, ColumnsBlock, blockTypeName } from "./types";
import { BlockRenderer } from "./block-renderer";
import { useT } from "@/lib/i18n/client";

interface EditorCanvasProps {
  blocks: EmailBlock[];
  selectedBlockId: string | null;
  dropTargetId: string | null;
  onSelect: (id: string | null) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<EmailBlock>) => void;
  onAddToColumn: (parentId: string, columnIndex: number, blockType: BlockType) => void;
  /** Move a top-level block one position up (-1) or down (1). */
  onMove: (id: string, direction: -1 | 1) => void;
}

const EDITABLE_INLINE = ["text", "heading", "button", "link"];

/** Move keyboard focus to the block at `index` (top level). */
function focusBlockAt(index: number) {
  const nodes = document.querySelectorAll<HTMLElement>("[data-editor-canvas] [data-block-root]");
  nodes[Math.max(0, Math.min(index, nodes.length - 1))]?.focus();
}

export function EditorCanvas({
  blocks,
  selectedBlockId,
  dropTargetId,
  onSelect,
  onDuplicate,
  onDelete,
  onUpdate,
  onAddToColumn,
  onMove,
}: EditorCanvasProps) {
  const t = useT();
  return (
    <div
      data-editor-canvas
      className="min-w-0 flex-1 overflow-y-auto bg-[#F0F0EE] p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onSelect(null);
      }}
    >
      <div
        className="mx-auto w-[600px] shrink-0 bg-white shadow-md"
        style={{ minHeight: 400 }}
      >
        {blocks.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-center">
            <div className="max-w-xs">
              <svg className="mx-auto mb-3 h-10 w-10 text-text-muted opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 5 9-5" />
              </svg>
              <p className="text-sm font-medium text-text-secondary">{t("Drag blocks here to start")}</p>
              <p className="mt-1 text-xs text-text-muted">{t("or choose a block from the sidebar (click or Enter)")}</p>
            </div>
          </div>
        ) : (
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            <p id="canvas-help" className="sr-only">
              {t("Use the up and down arrows to move between blocks, Enter to select or edit, Alt with the arrows to reorder, and Delete to remove the selected block.")}
            </p>
            {blocks.map((block, index) => (
              <SortableBlock
                key={block.id}
                index={index}
                total={blocks.length}
                onMove={onMove}
                block={block}
                isSelected={block.id === selectedBlockId}
                isDropTarget={block.id === dropTargetId}
                // Only blocks with children need these; passing them to the
                // rest would re-render every block on each selection change
                dropTargetId={hasChildren(block) ? dropTargetId : null}
                selectedBlockId={hasChildren(block) ? selectedBlockId : null}
                onSelect={onSelect}
                onDuplicate={onDuplicate}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onAddToColumn={onAddToColumn}
              />
            ))}
          </SortableContext>
        )}
      </div>
    </div>
  );
}

function hasChildren(block: EmailBlock) {
  return block.type === "columns" || block.type === "container";
}

const SortableBlock = memo(function SortableBlock({
  index,
  total,
  onMove,
  block,
  isSelected,
  isDropTarget,
  dropTargetId,
  selectedBlockId,
  onSelect,
  onDuplicate,
  onDelete,
  onUpdate,
  onAddToColumn,
}: {
  index: number;
  total: number;
  onMove: (id: string, direction: -1 | 1) => void;
  block: EmailBlock;
  isSelected: boolean;
  isDropTarget: boolean;
  dropTargetId: string | null;
  selectedBlockId: string | null;
  onSelect: (id: string | null) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<EmailBlock>) => void;
  onAddToColumn: (parentId: string, columnIndex: number, blockType: BlockType) => void;
}) {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const hasSelectedChild = block.type === "columns" && block.columns.some(
    (col) => col.blocks.some((b) => b.id === selectedBlockId)
  );

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (EDITABLE_INLINE.includes(block.type)) {
      setEditing(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || editing) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (isSelected && EDITABLE_INLINE.includes(block.type)) setEditing(true);
      else onSelect(block.id);
    } else if (e.key === "F2" && EDITABLE_INLINE.includes(block.type)) {
      e.preventDefault();
      onSelect(block.id);
      setEditing(true);
    } else if (e.key === "Escape") {
      onSelect(null);
    } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && e.altKey) {
      e.preventDefault();
      const dir = e.key === "ArrowUp" ? -1 : 1;
      if (index + dir < 0 || index + dir >= total) return;
      onMove(block.id, dir);
      requestAnimationFrame(() => focusBlockAt(index + dir));
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      focusBlockAt(index + (e.key === "ArrowUp" ? -1 : 1));
    }
  };

  const handleBlur = (newValue: string) => {
    setEditing(false);
    if (block.type === "text" || block.type === "heading") {
      onUpdate(block.id, { content: newValue });
    } else if (block.type === "button") {
      onUpdate(block.id, { text: newValue });
    } else if (block.type === "link") {
      onUpdate(block.id, { text: newValue });
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-block-root
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      aria-label={t("{type} block, {position} of {total}", { type: t(blockTypeName(block.type)), position: index + 1, total })}
      aria-describedby="canvas-help"
      onKeyDown={handleKeyDown}
      className={`group/block relative cursor-pointer ${
        isSelected
          ? "outline outline-2 outline-accent"
          : hasSelectedChild
          ? "outline outline-1 outline-accent/40"
          : "hover:outline hover:outline-1 hover:outline-accent/30"
      }`}
      onClick={(e) => { e.stopPropagation(); onSelect(block.id); }}
      onDoubleClick={handleDoubleClick}
    >
      {/* Drop indicator line */}
      {isDropTarget && (
        <div className="absolute -top-[2px] left-0 right-0 z-20">
          <div className="h-[3px] rounded-full bg-accent" />
          <div className="absolute -left-1 -top-[3px] h-[9px] w-[9px] rounded-full border-2 border-accent bg-white" />
          <div className="absolute -right-1 -top-[3px] h-[9px] w-[9px] rounded-full border-2 border-accent bg-white" />
        </div>
      )}

      {isSelected && !editing && !hasSelectedChild && (
        <BlockToolbar
          type={block.type}
          dragHandleProps={{ attributes, listeners }}
          onDuplicate={() => onDuplicate(block.id)}
          onDelete={() => onDelete(block.id)}
          onMoveUp={index > 0 ? () => onMove(block.id, -1) : undefined}
          onMoveDown={index < total - 1 ? () => onMove(block.id, 1) : undefined}
        />
      )}

      {editing ? (
        <InlineEditor block={block} onBlur={handleBlur} />
      ) : block.type === "columns" ? (
        <InteractiveColumns
          block={block}
          selectedBlockId={selectedBlockId}
          dropTargetId={dropTargetId}
          onSelect={onSelect}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onDuplicate={onDuplicate}
          onAddToColumn={onAddToColumn}
        />
      ) : (
        <BlockRenderer block={block} />
      )}
    </div>
  );
});

// ─── Shared Block Toolbar ──────────────────────────────

function BlockToolbar({
  type,
  dragHandleProps,
  onDuplicate,
  onDelete,
  onMoveUp,
  onMoveDown,
}: {
  type: string;
  dragHandleProps?: { attributes: ReturnType<typeof useSortable>["attributes"]; listeners: ReturnType<typeof useSortable>["listeners"] };
  onDuplicate: () => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
}) {
  const t = useT();
  const btn = "flex h-6 min-w-6 items-center justify-center rounded-t bg-accent px-1.5 text-white";
  const label = t(blockTypeName(type));
  return (
    // Right edge: email text is mostly left-aligned, so the toolbar rarely
    // covers the block above
    <div className="absolute -top-7 right-0 z-10 flex gap-1">
      {dragHandleProps && (
        <button {...dragHandleProps.attributes} {...dragHandleProps.listeners} className={`${btn} cursor-grab active:cursor-grabbing`} aria-label={t("Drag {type} block", { type: label })} title={t("Drag")}>
          <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="6" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="18" r="1" />
          </svg>
        </button>
      )}
      {onMoveUp && (
        <button onClick={(e) => { e.stopPropagation(); onMoveUp(); }} className={btn} aria-label={t("Move {type} block up", { type: label })} title={t("Move up")}>
          <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      )}
      {onMoveDown && (
        <button onClick={(e) => { e.stopPropagation(); onMoveDown(); }} className={btn} aria-label={t("Move {type} block down", { type: label })} title={t("Move down")}>
          <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
        </button>
      )}
      <button onClick={(e) => { e.stopPropagation(); onDuplicate(); }} className={btn} aria-label={t("Duplicate {type} block", { type: label })} title={t("Duplicate")}>
        <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
      </button>
      <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className={btn} aria-label={t("Delete {type} block", { type: label })} title={t("Delete")}>
        <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
        </svg>
      </button>
      <span aria-hidden="true" className="flex items-center rounded-t bg-accent px-2 text-[11px] font-medium text-white capitalize">
        {label}
      </span>
    </div>
  );
}

// ─── Interactive Columns ────────────────────────────────

function InteractiveColumns({
  block,
  selectedBlockId,
  dropTargetId,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  onAddToColumn,
}: {
  block: ColumnsBlock;
  selectedBlockId: string | null;
  dropTargetId: string | null;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, updates: Partial<EmailBlock>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onAddToColumn: (parentId: string, columnIndex: number, blockType: BlockType) => void;
}) {
  return (
    <div style={{ display: "flex", padding: block.styles?.padding ?? "8px 32px", gap: block.gap ?? 16 }}>
      {block.columns.map((col, colIdx) => (
        <DroppableColumn
          key={colIdx}
          parentId={block.id}
          colIdx={colIdx}
          width={col.width}
          blocks={col.blocks}
          selectedBlockId={selectedBlockId}
          dropTargetId={dropTargetId}
          onSelect={onSelect}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onDuplicate={onDuplicate}
          onAddToColumn={onAddToColumn}
        />
      ))}
    </div>
  );
}

// ─── Droppable Column with Sortable Children ────────────

function DroppableColumn({
  parentId,
  colIdx,
  width,
  blocks,
  selectedBlockId,
  dropTargetId,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
  onAddToColumn,
}: {
  parentId: string;
  colIdx: number;
  width: string;
  blocks: EmailBlock[];
  selectedBlockId: string | null;
  dropTargetId: string | null;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, updates: Partial<EmailBlock>) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onAddToColumn: (parentId: string, columnIndex: number, blockType: BlockType) => void;
}) {
  const t = useT();
  const droppableId = `col:${parentId}:${colIdx}`;
  const { setNodeRef, isOver } = useDroppable({
    id: droppableId,
    data: { type: "column", parentId, columnIndex: colIdx },
  });

  return (
    <div
      ref={setNodeRef}
      style={
        /px$/.test(width) ? { width, flexShrink: 0, minHeight: 60 }
          : /%$/.test(width) ? { width, minWidth: 0, minHeight: 60 }
          : { flex: 1, minWidth: 0, minHeight: 60 }
      }
      className={`rounded border border-dashed transition-colors ${
        isOver
          ? "border-accent bg-accent-light/30"
          : "border-border-muted"
      }`}
      onClick={(e) => { e.stopPropagation(); onSelect(parentId); }}
    >
      {blocks.length === 0 ? (
        <div className="flex h-full min-h-[60px] flex-col items-center justify-center p-2">
          <span className={`text-[10px] ${isOver ? "font-medium text-accent" : "text-text-muted"}`}>
            {isOver ? t("Drop here") : t("Drag or click +")}
          </span>
          {!isOver && (
            <AddBlockInline parentId={parentId} colIdx={colIdx} onAddToColumn={onAddToColumn} />
          )}
        </div>
      ) : (
        <div className="flex flex-col">
          <SortableContext
            items={blocks.map((b) => b.id)}
            strategy={verticalListSortingStrategy}
          >
            {blocks.map((child) => (
              <SortableColumnChild
                key={child.id}
                block={child}
                parentId={parentId}
                columnIndex={colIdx}
                isSelected={child.id === selectedBlockId}
                isDropTarget={child.id === dropTargetId}
                onSelect={onSelect}
                onUpdate={onUpdate}
                onDelete={() => onDelete(child.id)}
                onDuplicate={() => onDuplicate(child.id)}
              />
            ))}
          </SortableContext>
          <AddBlockInline parentId={parentId} colIdx={colIdx} onAddToColumn={onAddToColumn} />
        </div>
      )}
    </div>
  );
}

// ─── Sortable Child Block inside Column ─────────────────

function SortableColumnChild({
  block,
  parentId,
  columnIndex,
  isSelected,
  isDropTarget,
  onSelect,
  onUpdate,
  onDelete,
  onDuplicate,
}: {
  block: EmailBlock;
  parentId: string;
  columnIndex: number;
  isSelected: boolean;
  isDropTarget: boolean;
  onSelect: (id: string | null) => void;
  onUpdate: (id: string, updates: Partial<EmailBlock>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const t = useT();
  const [editing, setEditing] = useState(false);
  const label = t(blockTypeName(block.type));
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id,
    data: { type: "column-child", parentId, columnIndex },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (["text", "heading", "button", "link"].includes(block.type)) {
      setEditing(true);
    }
  };

  const handleBlur = (newValue: string) => {
    setEditing(false);
    if (block.type === "text" || block.type === "heading") {
      onUpdate(block.id, { content: newValue });
    } else if (block.type === "button") {
      onUpdate(block.id, { text: newValue });
    } else if (block.type === "link") {
      onUpdate(block.id, { text: newValue });
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group/child relative cursor-pointer ${
        isSelected
          ? "outline outline-2 outline-accent"
          : "hover:outline hover:outline-1 hover:outline-accent/30"
      }`}
      onClick={(e) => { e.stopPropagation(); onSelect(block.id); }}
      onDoubleClick={handleDoubleClick}
    >
      {/* Drop indicator line */}
      {isDropTarget && (
        <div className="absolute -top-[2px] left-0 right-0 z-20">
          <div className="h-[2px] rounded-full bg-accent" />
        </div>
      )}

      {isSelected && !editing && (
        <div className="absolute -top-7 right-0 z-20 flex gap-1">
          <button {...attributes} {...listeners} className="flex h-6 min-w-6 cursor-grab items-center justify-center rounded-t bg-accent px-1 active:cursor-grabbing" aria-label={t("Drag {type} block", { type: label })} title={t("Drag")}>
            <svg aria-hidden="true" className="h-2.5 w-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="6" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="18" r="1" />
            </svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDuplicate(); }} className="flex h-6 min-w-6 items-center justify-center rounded-t bg-accent px-1" aria-label={t("Duplicate {type} block", { type: label })} title={t("Duplicate")}>
            <svg aria-hidden="true" className="h-2.5 w-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="flex h-6 min-w-6 items-center justify-center rounded-t bg-accent px-1" aria-label={t("Delete {type} block", { type: label })} title={t("Delete")}>
            <svg aria-hidden="true" className="h-2.5 w-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
          </button>
          <span aria-hidden="true" className="flex items-center rounded-t bg-accent px-1.5 text-[10px] font-medium text-white capitalize">
            {label}
          </span>
        </div>
      )}

      {editing ? (
        <InlineEditor block={block} onBlur={handleBlur} compact />
      ) : (
        <BlockRenderer block={block} compact />
      )}
    </div>
  );
}

// ─── Inline Add Block Button ────────────────────────────

function AddBlockInline({
  parentId,
  colIdx,
  onAddToColumn,
}: {
  parentId: string;
  colIdx: number;
  onAddToColumn: (parentId: string, columnIndex: number, blockType: BlockType) => void;
}) {
  const t = useT();
  const [showMenu, setShowMenu] = useState(false);

  if (!showMenu) {
    return (
      <div className="flex justify-center py-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover/block:opacity-100 group-focus-within/block:opacity-100">
        <button
          type="button"
          aria-label={t("Add a block to column {number}", { number: colIdx + 1 })}
          onClick={(e) => { e.stopPropagation(); setShowMenu(true); }}
          className="flex h-6 items-center gap-0.5 rounded px-2 text-[11px] text-accent hover:bg-accent-light"
        >
          <svg aria-hidden="true" className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {t("Add")}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-1 border-t border-dashed border-accent/20 p-1.5">
      {(["text", "heading", "button", "image", "divider", "spacer"] as BlockType[]).map((type) => {
        const name = t(blockTypeName(type)).toLowerCase();
        return (
          <button
            key={type}
            onClick={(e) => {
              e.stopPropagation();
              onAddToColumn(parentId, colIdx, type);
              setShowMenu(false);
            }}
            className="h-6 rounded bg-accent-light px-2 text-[11px] font-medium text-accent hover:bg-accent/20"
            aria-label={t("Add {type} block", { type: name })}
          >
            + {name}
          </button>
        );
      })}
      <button
        onClick={(e) => { e.stopPropagation(); setShowMenu(false); }}
        aria-label={t("Cancel")}
        className="h-6 w-6 rounded text-[11px] text-text-muted hover:bg-border-muted"
      >
        &times;
      </button>
    </div>
  );
}

// ─── Inline Editor ──────────────────────────────────────

function InlineEditor({ block, onBlur, compact }: { block: EmailBlock; onBlur: (value: string) => void; compact?: boolean }) {
  const getInitialValue = () => {
    if (block.type === "text" || block.type === "heading") return block.content;
    if (block.type === "button") return block.text;
    if (block.type === "link") return block.text;
    return "";
  };

  const getStyle = (): React.CSSProperties => {
    const pad = compact ? "8px 12px" : undefined;
    if (block.type === "text") {
      return {
        fontSize: block.fontSize ?? 16,
        color: block.color ?? "#4B4B4B",
        fontWeight: block.fontWeight ?? "normal",
        lineHeight: block.lineHeight ?? 1.6,
        padding: pad ?? block.styles?.padding ?? "16px 32px",
        textAlign: block.styles?.textAlign ?? "left",
        width: "100%",
        border: "none",
        outline: "2px solid #B8401F",
        outlineOffset: -2,
        background: "#FEF2EE",
        resize: "none",
        fontFamily: "inherit",
      };
    }
    if (block.type === "heading") {
      const sizes: Record<number, number> = { 1: 28, 2: 22, 3: 18, 4: 16, 5: 14, 6: 12 };
      return {
        fontSize: compact ? Math.min(sizes[block.level ?? 2] ?? 22, 18) : (sizes[block.level ?? 2] ?? 22),
        fontWeight: "bold",
        color: block.color ?? "#1A1A1A",
        padding: pad ?? block.styles?.padding ?? "16px 32px",
        width: "100%",
        border: "none",
        outline: "2px solid #B8401F",
        outlineOffset: -2,
        background: "#FEF2EE",
        fontFamily: "inherit",
      };
    }
    if (block.type === "button") {
      return {
        fontSize: block.fontSize ?? 14,
        fontWeight: 600,
        color: block.color ?? "#FFFFFF",
        backgroundColor: block.backgroundColor ?? "#B8401F",
        padding: compact
          ? `${Math.min(block.paddingY ?? 12, 8)}px ${Math.min(block.paddingX ?? 28, 16)}px`
          : `${block.paddingY ?? 12}px ${block.paddingX ?? 28}px`,
        borderRadius: block.borderRadius ?? 6,
        border: "none",
        outline: "2px solid #1A1A1A",
        textAlign: "center",
        cursor: "text",
      };
    }
    return {
      fontSize: 14,
      padding: pad ?? "8px 32px",
      width: "100%",
      border: "none",
      outline: "2px solid #B8401F",
      background: "#FEF2EE",
    };
  };

  const isMultiline = block.type === "text";

  return isMultiline ? (
    <textarea
      defaultValue={getInitialValue()}
      onBlur={(e) => onBlur(e.target.value)}
      autoFocus
      rows={compact ? 2 : 3}
      style={getStyle()}
    />
  ) : (
    <div style={{ padding: block.type === "button" ? (compact ? "4px 8px" : "8px 32px") : undefined, textAlign: block.type === "button" ? "center" : undefined }}>
      <input
        type="text"
        defaultValue={getInitialValue()}
        onBlur={(e) => onBlur(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
        autoFocus
        style={getStyle()}
      />
    </div>
  );
}
