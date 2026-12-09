"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverEvent,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { BlockSidebar } from "./block-sidebar";
import { EditorCanvas } from "./editor-canvas";
import { PropertiesPanel } from "./properties-panel";
import { useEditorState } from "./use-editor-state";
import { EmailDocument, EmailBlock, BlockType, BLOCK_DEFINITIONS, blockTypeName } from "./types";
import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/translate";

// Custom collision: only detect when pointer is actually inside a droppable
const pointerInsideOnly: CollisionDetection = (args) => {
  const pointerCollisions = pointerWithin(args);
  if (pointerCollisions.length > 0) return pointerCollisions;
  return rectIntersection(args);
};

export interface BrandKitColors {
  id: string;
  name: string;
  primaryColor: string | null;
  secondaryColor: string | null;
  fontFamily: string | null;
  logoUrl: string | null;
}

interface VisualEditorProps {
  initialDocument: EmailDocument;
  onDocumentChange: (doc: EmailDocument) => void;
  brandKit?: BrandKitColors | null;
  /** False while another tab or a dialog is shown: keyboard shortcuts are off. */
  active?: boolean;
}

/** Text fields and code editors keep their native keys (undo, delete). */
function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    !!target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], .cm-editor')
  );
}

export function VisualEditor({
  initialDocument,
  onDocumentChange,
  brandKit,
  active = true,
}: VisualEditorProps) {
  const t = useT();
  const [showProps, setShowProps] = useState(true);
  const [panelWidth, setPanelWidth] = useState(240);
  const isResizing = useRef(false);
  const resizeHandleRef = useRef<HTMLDivElement>(null);
  const [dragInfo, setDragInfo] = useState<{ type: string; label: string } | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  const {
    document: doc,
    blocks,
    selectedBlockId,
    selectedBlock,
    selectedBlockPath,
    addBlock,
    moveBlock,
    moveToColumn,
    reorderInColumn,
    moveRootToColumn,
    moveColumnToRoot,
    updateBlock,
    updateSettings,
    applyBrandKit,
    deleteBlock,
    duplicateBlock,
    selectBlock,
    undo,
    redo,
  } = useEditorState(initialDocument);

  // Apply brand kit to ALL blocks when it changes
  const prevBrandKitId = useRef(brandKit?.id);
  useEffect(() => {
    if (brandKit && brandKit.id !== prevBrandKitId.current) {
      prevBrandKitId.current = brandKit.id;
      applyBrandKit(brandKit.primaryColor, brandKit.secondaryColor, brandKit.fontFamily);
    } else if (!brandKit && prevBrandKitId.current) {
      prevBrandKitId.current = undefined;
      // Reset to defaults
      applyBrandKit(null, null, null);
    }
  }, [brandKit, applyBrandKit]);

  // Wrap addBlock to apply brand kit colors to new blocks
  const addBlockWithBrand = useCallback(
    (blockType: BlockType, index?: number, parentId?: string, columnIndex?: number) => {
      // Brand colors go into the new block as it is created
      const overrides: Record<string, unknown> = {};
      if (brandKit?.primaryColor) {
        if (["button", "header"].includes(blockType)) overrides.backgroundColor = brandKit.primaryColor;
        if (["link"].includes(blockType)) overrides.color = brandKit.primaryColor;
      }
      if (brandKit?.secondaryColor) {
        if (["text", "heading"].includes(blockType)) overrides.color = brandKit.secondaryColor;
      }
      if (brandKit?.fontFamily) {
        if (["text", "heading"].includes(blockType)) overrides.fontFamily = brandKit.fontFamily;
      }
      addBlock(blockType, index, parentId, columnIndex, overrides as Partial<EmailBlock>);
    },
    [addBlock, brandKit]
  );

  const handleAddToColumn = useCallback(
    (parentId: string, columnIndex: number, blockType: BlockType) =>
      addBlockWithBrand(blockType, undefined, parentId, columnIndex),
    [addBlockWithBrand]
  );

  // Read through a ref so the callback stays the same while blocks change
  const blocksRef = useRef(blocks);
  useEffect(() => { blocksRef.current = blocks; }, [blocks]);
  const handleCanvasMove = useCallback((id: string, dir: -1 | 1) => {
    const from = blocksRef.current.findIndex((b) => b.id === id);
    if (from !== -1) moveBlock(from, from + dir);
  }, [moveBlock]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    onDocumentChange(doc);
  }, [doc, onDocumentChange]);

  useEffect(() => {
    if (!active) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || isEditableTarget(e.target)) return;
      if (document.querySelector('dialog[open], [aria-modal="true"]')) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.key === "z" || e.key === "Z")) {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if (mod && (e.key === "y" || e.key === "Y")) {
        e.preventDefault();
        redo();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && selectedBlockId) {
        // Only when the focus is on the page itself or inside the canvas,
        // never on a button, link or control elsewhere
        const target = e.target as Element | null;
        const onCanvas =
          target === document.body || !!target?.closest?.("[data-editor-canvas]");
        if (!onCanvas) return;
        e.preventDefault();
        deleteBlock(selectedBlockId);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, selectedBlockId, deleteBlock, undo, redo]);

  // --- Resize handle logic ---
  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isResizing.current = true;
    const startX = e.clientX;
    const startWidth = panelWidth;

    function onMouseMove(ev: MouseEvent) {
      if (!isResizing.current) return;
      const delta = startX - ev.clientX;
      const newWidth = Math.min(400, Math.max(180, startWidth + delta));
      setPanelWidth(newWidth);
    }

    function onMouseUp() {
      isResizing.current = false;
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }, [panelWidth]);

  // --- Drag overlay info ---
  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const data = event.active.data.current;
      if (data?.type === "new-block") {
        const def = BLOCK_DEFINITIONS.find((d) => d.type === data.blockType);
        setDragInfo({ type: data.blockType as string, label: def?.label ?? data.blockType });
      } else if (data?.type === "column-child") {
        const block = blocks.flatMap((b) =>
          b.type === "columns" ? b.columns.flatMap((c) => c.blocks) : []
        ).find((b) => b.id === event.active.id);
        setDragInfo({ type: block?.type ?? "block", label: block ? blockTypeName(block.type) : msg("Block") });
      } else {
        const block = blocks.find((b) => b.id === event.active.id);
        setDragInfo({ type: block?.type ?? "block", label: block ? blockTypeName(block.type) : msg("Block") });
      }
    },
    [blocks]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setDragInfo(null);
      setDropTargetId(null);
      const { active, over } = event;
      if (!over) return;

      const activeData = active.data.current;
      const overData = over.data.current;
      const overId = String(over.id);

      // ─── Case 1: New block from sidebar ───────────
      if (activeData?.type === "new-block") {
        const blockType = activeData.blockType as BlockType;

        if (overData?.type === "column") {
          addBlockWithBrand(blockType, undefined, overData.parentId, overData.columnIndex);
          return;
        }
        if (overData?.type === "column-child") {
          addBlockWithBrand(blockType, undefined, overData.parentId, overData.columnIndex);
          return;
        }

        const overIndex = blocks.findIndex((b) => b.id === over.id);
        addBlockWithBrand(blockType, overIndex >= 0 ? overIndex : undefined);
        return;
      }

      // ─── Case 2: Column child being dragged ──────
      if (activeData?.type === "column-child") {
        const fromParent = activeData.parentId as string;
        const fromCol = activeData.columnIndex as number;

        // Dropped on a column drop zone
        if (overData?.type === "column") {
          moveToColumn(String(active.id), overData.parentId as string, overData.columnIndex as number);
          return;
        }

        // Dropped on another column child
        if (overData?.type === "column-child") {
          const toParent = overData.parentId as string;
          const toCol = overData.columnIndex as number;

          if (fromParent === toParent && fromCol === toCol) {
            const parentBlock = blocks.find((b) => b.id === fromParent);
            if (parentBlock?.type === "columns") {
              const colBlocks = parentBlock.columns[fromCol].blocks;
              const fromIndex = colBlocks.findIndex((b) => b.id === active.id);
              const toIndex = colBlocks.findIndex((b) => b.id === over.id);
              if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
                reorderInColumn(fromParent, fromCol, fromIndex, toIndex);
              }
            }
            return;
          }

          const targetBlock = blocks.find((b) => b.id === toParent);
          if (targetBlock?.type === "columns") {
            const targetColBlocks = targetBlock.columns[toCol].blocks;
            const targetIndex = targetColBlocks.findIndex((b) => b.id === over.id);
            moveToColumn(String(active.id), toParent, toCol, targetIndex >= 0 ? targetIndex : undefined);
          }
          return;
        }

        // Dropped on a root block → move column child to root
        const rootIndex = blocks.findIndex((b) => b.id === overId);
        if (rootIndex >= 0) {
          moveColumnToRoot(String(active.id), rootIndex);
        }
        return;
      }

      // ─── Case 3: Root block being dragged ─────────
      if (active.id !== over.id) {
        // Root → Column: drop onto a column zone
        if (overData?.type === "column") {
          moveRootToColumn(String(active.id), overData.parentId as string, overData.columnIndex as number);
          return;
        }

        // Root → Root: reorder
        if (!overData?.type || overData?.type === undefined) {
          const oldIndex = blocks.findIndex((b) => b.id === active.id);
          const newIndex = blocks.findIndex((b) => b.id === overId);
          if (oldIndex >= 0 && newIndex >= 0) {
            moveBlock(oldIndex, newIndex);
          }
        }
      }
    },
    [blocks, addBlockWithBrand, moveBlock, moveToColumn, reorderInColumn, moveRootToColumn, moveColumnToRoot]
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      setDropTargetId(event.over ? String(event.over.id) : null);
    },
    []
  );

  const handleDragCancel = useCallback(() => {
    setDragInfo(null);
    setDropTargetId(null);
  }, []);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerInsideOnly}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex h-full w-full overflow-hidden">
        <BlockSidebar onAddBlock={(type) => addBlockWithBrand(type)} />
        <EditorCanvas
          blocks={blocks}
          selectedBlockId={selectedBlockId}
          dropTargetId={dragInfo ? dropTargetId : null}
          onSelect={selectBlock}
          onDuplicate={duplicateBlock}
          onDelete={deleteBlock}
          onMove={handleCanvasMove}
          onUpdate={updateBlock}
          onAddToColumn={handleAddToColumn}
        />
        {/* Properties toggle button when collapsed */}
        {!showProps && (
          <button
            onClick={() => setShowProps(true)}
            className="flex h-full w-8 shrink-0 items-center justify-center border-l border-border bg-surface text-text-muted hover:bg-border-muted hover:text-text-primary"
            title={t("Show properties")}
            aria-label={t("Show properties")}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}
        {showProps && (
          <>
            {/* Resize handle */}
            <div
              ref={resizeHandleRef}
              onMouseDown={handleResizeMouseDown}
              className="group flex h-full w-1 shrink-0 cursor-col-resize items-center justify-center hover:bg-border active:bg-accent"
            >
              <div className="h-8 w-0.5 rounded-full bg-transparent group-hover:bg-text-muted group-active:bg-accent" />
            </div>
            {/* Properties panel wrapper with dynamic width */}
            <div
              className="h-full shrink-0 overflow-hidden"
              style={{ width: panelWidth }}
            >
              <PropertiesPanel
                block={selectedBlock}
                breadcrumb={selectedBlockPath}
                onUpdate={(updates) => {
                  if (selectedBlockId) updateBlock(selectedBlockId, updates);
                }}
                onClose={() => setShowProps(false)}
              />
            </div>
          </>
        )}
      </div>

      {/* Drag Overlay — visual preview that follows cursor */}
      <DragOverlay dropAnimation={null}>
        {dragInfo && (
          <div className="flex items-center gap-2 rounded-lg border border-accent bg-white px-3 py-2 shadow-lg">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-accent-light">
              <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-text-primary capitalize">{t(dragInfo.label)}</span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
