import { useReducer, useCallback } from "react";
import { EmailBlock, EmailDocument, BlockType, createDefaultBlock, ColumnsBlock, ContainerBlock } from "./types";

interface EditorState {
  document: EmailDocument;
  selectedBlockId: string | null;
  past: EmailDocument[];
  future: EmailDocument[];
}

type Action =
  | { type: "ADD_BLOCK"; blockType: BlockType; index?: number; parentId?: string; columnIndex?: number; overrides?: Partial<EmailBlock> }
  | { type: "MOVE_BLOCK"; fromIndex: number; toIndex: number }
  | { type: "MOVE_TO_COLUMN"; blockId: string; targetParentId: string; targetColumnIndex: number; targetIndex?: number }
  | { type: "REORDER_IN_COLUMN"; parentId: string; columnIndex: number; fromIndex: number; toIndex: number }
  | { type: "MOVE_ROOT_TO_COLUMN"; blockId: string; targetParentId: string; targetColumnIndex: number }
  | { type: "MOVE_COLUMN_TO_ROOT"; blockId: string; targetIndex: number }
  | { type: "UPDATE_BLOCK"; blockId: string; updates: Partial<EmailBlock> }
  | { type: "DELETE_BLOCK"; blockId: string }
  | { type: "DUPLICATE_BLOCK"; blockId: string }
  | { type: "SELECT_BLOCK"; blockId: string | null }
  | { type: "SET_DOCUMENT"; document: EmailDocument }
  | { type: "UPDATE_SETTINGS"; settings: Partial<EmailDocument["settings"]> }
  | { type: "APPLY_BRAND_KIT"; primaryColor: string | null; secondaryColor: string | null; fontFamily: string | null }
  | { type: "UNDO" }
  | { type: "REDO" };

function pushHistory(state: EditorState): EditorState {
  return {
    ...state,
    past: [...state.past.slice(-30), state.document],
    future: [],
  };
}

// Find the breadcrumb path to a block by ID
function findBlockPath(blocks: EmailBlock[], id: string): string[] | null {
  for (const block of blocks) {
    if (block.id === id) return [block.type];
    if (block.type === "columns") {
      for (let i = 0; i < block.columns.length; i++) {
        const found = findBlockPath(block.columns[i].blocks, id);
        if (found) return ["columns", `col ${i + 1}`, ...found];
      }
    }
    if (block.type === "container") {
      const found = findBlockPath(block.blocks, id);
      if (found) return ["container", ...found];
    }
  }
  return null;
}

// Deep find a block by ID (searches inside columns and containers)
function findBlockDeep(blocks: EmailBlock[], id: string): EmailBlock | null {
  for (const block of blocks) {
    if (block.id === id) return block;
    if (block.type === "columns") {
      for (const col of block.columns) {
        const found = findBlockDeep(col.blocks, id);
        if (found) return found;
      }
    }
    if (block.type === "container") {
      const found = findBlockDeep(block.blocks, id);
      if (found) return found;
    }
  }
  return null;
}

// Deep update a block by ID
// Untouched blocks keep their object, so memoized views of them skip rendering
function updateBlockDeep(blocks: EmailBlock[], id: string, updates: Partial<EmailBlock>): EmailBlock[] {
  let changed = false;
  const next = blocks.map((b) => {
    if (b.id === id) { changed = true; return { ...b, ...updates } as EmailBlock; }
    if (b.type === "columns") {
      let colChanged = false;
      const columns = b.columns.map((col) => {
        const inner = updateBlockDeep(col.blocks, id, updates);
        if (inner === col.blocks) return col;
        colChanged = true;
        return { ...col, blocks: inner };
      });
      if (!colChanged) return b;
      changed = true;
      return { ...b, columns } as ColumnsBlock;
    }
    if (b.type === "container") {
      const inner = updateBlockDeep(b.blocks, id, updates);
      if (inner === b.blocks) return b;
      changed = true;
      return { ...b, blocks: inner } as ContainerBlock;
    }
    return b;
  });
  return changed ? next : blocks;
}

// Deep delete a block by ID
function deleteBlockDeep(blocks: EmailBlock[], id: string): EmailBlock[] {
  return blocks
    .filter((b) => b.id !== id)
    .map((b) => {
      if (b.type === "columns") {
        return {
          ...b,
          columns: b.columns.map((col) => ({
            ...col,
            blocks: deleteBlockDeep(col.blocks, id),
          })),
        } as ColumnsBlock;
      }
      if (b.type === "container") {
        return {
          ...b,
          blocks: deleteBlockDeep(b.blocks, id),
        } as ContainerBlock;
      }
      return b;
    });
}

// Deep duplicate a block by ID
function duplicateBlockDeep(blocks: EmailBlock[], id: string): EmailBlock[] {
  const result: EmailBlock[] = [];
  for (const b of blocks) {
    result.push(b);
    if (b.id === id) {
      const dup = { ...JSON.parse(JSON.stringify(b)), id: crypto.randomUUID().slice(0, 8) };
      result.push(dup);
    }
    // Also check nested
    if (b.type === "columns") {
      const last = result[result.length - 1] as ColumnsBlock;
      result[result.length - 1] = {
        ...last,
        columns: last.columns.map((col) => ({
          ...col,
          blocks: duplicateBlockDeep(col.blocks, id),
        })),
      };
    }
    if (b.type === "container") {
      const last = result[result.length - 1] as ContainerBlock;
      result[result.length - 1] = {
        ...last,
        blocks: duplicateBlockDeep(last.blocks, id),
      };
    }
  }
  return result;
}

/** Exported for tests */
export function reducer(state: EditorState, action: Action): EditorState {
  switch (action.type) {
    case "ADD_BLOCK": {
      const newBlock = { ...createDefaultBlock(action.blockType), ...action.overrides } as EmailBlock;
      const prev = pushHistory(state);

      // Add to a column or container
      if (action.parentId !== undefined && action.columnIndex !== undefined) {
        const blocks = state.document.blocks.map((b) => {
          if (b.id === action.parentId && b.type === "columns") {
            const cols = [...b.columns];
            const colBlocks = [...cols[action.columnIndex!].blocks];
            colBlocks.push(newBlock);
            cols[action.columnIndex!] = { ...cols[action.columnIndex!], blocks: colBlocks };
            return { ...b, columns: cols } as ColumnsBlock;
          }
          return b;
        });
        return { ...prev, document: { ...state.document, blocks }, selectedBlockId: newBlock.id };
      }

      // Add to container
      if (action.parentId !== undefined) {
        const blocks = state.document.blocks.map((b) => {
          if (b.id === action.parentId && b.type === "container") {
            return { ...b, blocks: [...b.blocks, newBlock] } as ContainerBlock;
          }
          return b;
        });
        return { ...prev, document: { ...state.document, blocks }, selectedBlockId: newBlock.id };
      }

      // Add to root
      const blocks = [...state.document.blocks];
      const idx = action.index ?? blocks.length;
      blocks.splice(idx, 0, newBlock);
      return { ...prev, document: { ...state.document, blocks }, selectedBlockId: newBlock.id };
    }

    case "MOVE_BLOCK": {
      const blocks = [...state.document.blocks];
      const [moved] = blocks.splice(action.fromIndex, 1);
      blocks.splice(action.toIndex, 0, moved);
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks } };
    }

    case "MOVE_TO_COLUMN": {
      // Remove the block from wherever it is (root or another column)
      const block = findBlockDeep(state.document.blocks, action.blockId);
      if (!block) return state;
      let blocks = deleteBlockDeep(state.document.blocks, action.blockId);
      // Insert into target column
      blocks = blocks.map((b) => {
        if (b.id === action.targetParentId && b.type === "columns") {
          const cols = [...b.columns];
          const colBlocks = [...cols[action.targetColumnIndex].blocks];
          const idx = action.targetIndex ?? colBlocks.length;
          colBlocks.splice(idx, 0, { ...block, id: block.id });
          cols[action.targetColumnIndex] = { ...cols[action.targetColumnIndex], blocks: colBlocks };
          return { ...b, columns: cols } as ColumnsBlock;
        }
        return b;
      });
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks }, selectedBlockId: block.id };
    }

    case "REORDER_IN_COLUMN": {
      const blocks = state.document.blocks.map((b) => {
        if (b.id === action.parentId && b.type === "columns") {
          const cols = [...b.columns];
          const colBlocks = [...cols[action.columnIndex].blocks];
          const [moved] = colBlocks.splice(action.fromIndex, 1);
          colBlocks.splice(action.toIndex, 0, moved);
          cols[action.columnIndex] = { ...cols[action.columnIndex], blocks: colBlocks };
          return { ...b, columns: cols } as ColumnsBlock;
        }
        return b;
      });
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks } };
    }

    case "MOVE_ROOT_TO_COLUMN": {
      // Remove block from root level, add to target column
      const block = state.document.blocks.find((b) => b.id === action.blockId);
      if (!block || block.type === "columns") return state; // don't nest columns
      const remaining = state.document.blocks.filter((b) => b.id !== action.blockId);
      const blocks = remaining.map((b) => {
        if (b.id === action.targetParentId && b.type === "columns") {
          const cols = [...b.columns];
          const colBlocks = [...cols[action.targetColumnIndex].blocks, block];
          cols[action.targetColumnIndex] = { ...cols[action.targetColumnIndex], blocks: colBlocks };
          return { ...b, columns: cols } as ColumnsBlock;
        }
        return b;
      });
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks }, selectedBlockId: block.id };
    }

    case "MOVE_COLUMN_TO_ROOT": {
      // Remove block from its column, insert at root level
      const block = findBlockDeep(state.document.blocks, action.blockId);
      if (!block) return state;
      let blocks = deleteBlockDeep(state.document.blocks, action.blockId);
      blocks = [...blocks];
      blocks.splice(action.targetIndex, 0, block);
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks }, selectedBlockId: block.id };
    }

    case "UPDATE_BLOCK": {
      const blocks = updateBlockDeep(state.document.blocks, action.blockId, action.updates);
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks } };
    }

    case "DELETE_BLOCK": {
      const blocks = deleteBlockDeep(state.document.blocks, action.blockId);
      const prev = pushHistory(state);
      return {
        ...prev,
        document: { ...state.document, blocks },
        selectedBlockId: state.selectedBlockId === action.blockId ? null : state.selectedBlockId,
      };
    }

    case "DUPLICATE_BLOCK": {
      const blocks = duplicateBlockDeep(state.document.blocks, action.blockId);
      const prev = pushHistory(state);
      return { ...prev, document: { ...state.document, blocks } };
    }

    case "SELECT_BLOCK":
      return { ...state, selectedBlockId: action.blockId };

    case "SET_DOCUMENT":
      return { ...state, document: action.document, past: [], future: [], selectedBlockId: null };

    case "UPDATE_SETTINGS": {
      const prev = pushHistory(state);
      return {
        ...prev,
        document: {
          ...state.document,
          settings: { ...state.document.settings, ...action.settings },
        },
      };
    }

    case "APPLY_BRAND_KIT": {
      const primary = action.primaryColor ?? "#B8401F";
      const secondary = action.secondaryColor ?? "#1A1A1A";
      const font = action.fontFamily ?? "Arial, sans-serif";

      // Update all blocks' colors to match brand kit
      function applyToBlock(b: EmailBlock): EmailBlock {
        switch (b.type) {
          case "text":
            return { ...b, color: secondary, fontFamily: font };
          case "heading":
            return { ...b, color: secondary, fontFamily: font };
          case "button":
            return { ...b, backgroundColor: primary };
          case "link":
            return { ...b, color: primary };
          case "header":
            return { ...b, backgroundColor: undefined };
          case "columns":
            return {
              ...b,
              columns: b.columns.map((col) => ({
                ...col,
                blocks: col.blocks.map(applyToBlock),
              })),
            } as ColumnsBlock;
          case "container":
            return {
              ...b,
              blocks: b.blocks.map(applyToBlock),
            } as ContainerBlock;
          default:
            return b;
        }
      }

      const blocks = state.document.blocks.map(applyToBlock);
      const prev = pushHistory(state);
      return {
        ...prev,
        document: {
          ...state.document,
          settings: { ...state.document.settings, fontFamily: font },
          blocks,
        },
      };
    }

    case "UNDO": {
      if (state.past.length === 0) return state;
      const prev = state.past[state.past.length - 1];
      return { ...state, document: prev, past: state.past.slice(0, -1), future: [state.document, ...state.future], selectedBlockId: null };
    }

    case "REDO": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return { ...state, document: next, past: [...state.past, state.document], future: state.future.slice(1), selectedBlockId: null };
    }

    default:
      return state;
  }
}

const DEFAULT_DOCUMENT: EmailDocument = {
  settings: { width: 600, backgroundColor: "#FAFAF8", fontFamily: "Arial, sans-serif" },
  blocks: [],
};

export function useEditorState(initialDocument?: EmailDocument) {
  const [state, dispatch] = useReducer(reducer, {
    document: initialDocument ?? DEFAULT_DOCUMENT,
    selectedBlockId: null,
    past: [],
    future: [],
  });


  const addBlock = useCallback(
    (blockType: BlockType, index?: number, parentId?: string, columnIndex?: number, overrides?: Partial<EmailBlock>) =>
      dispatch({ type: "ADD_BLOCK", blockType, index, parentId, columnIndex, overrides }),
    []
  );

  const moveBlock = useCallback(
    (fromIndex: number, toIndex: number) => dispatch({ type: "MOVE_BLOCK", fromIndex, toIndex }),
    []
  );

  const moveToColumn = useCallback(
    (blockId: string, targetParentId: string, targetColumnIndex: number, targetIndex?: number) =>
      dispatch({ type: "MOVE_TO_COLUMN", blockId, targetParentId, targetColumnIndex, targetIndex }),
    []
  );

  const reorderInColumn = useCallback(
    (parentId: string, columnIndex: number, fromIndex: number, toIndex: number) =>
      dispatch({ type: "REORDER_IN_COLUMN", parentId, columnIndex, fromIndex, toIndex }),
    []
  );

  const moveRootToColumn = useCallback(
    (blockId: string, targetParentId: string, targetColumnIndex: number) =>
      dispatch({ type: "MOVE_ROOT_TO_COLUMN", blockId, targetParentId, targetColumnIndex }),
    []
  );

  const moveColumnToRoot = useCallback(
    (blockId: string, targetIndex: number) =>
      dispatch({ type: "MOVE_COLUMN_TO_ROOT", blockId, targetIndex }),
    []
  );

  const updateBlock = useCallback(
    (blockId: string, updates: Partial<EmailBlock>) => dispatch({ type: "UPDATE_BLOCK", blockId, updates }),
    []
  );

  const deleteBlock = useCallback(
    (blockId: string) => dispatch({ type: "DELETE_BLOCK", blockId }),
    []
  );

  const duplicateBlock = useCallback(
    (blockId: string) => dispatch({ type: "DUPLICATE_BLOCK", blockId }),
    []
  );

  const selectBlock = useCallback(
    (blockId: string | null) => dispatch({ type: "SELECT_BLOCK", blockId }),
    []
  );

  const applyBrandKit = useCallback(
    (primaryColor: string | null, secondaryColor: string | null, fontFamily: string | null) =>
      dispatch({ type: "APPLY_BRAND_KIT", primaryColor, secondaryColor, fontFamily }),
    []
  );

  const updateSettings = useCallback(
    (settings: Partial<EmailDocument["settings"]>) => dispatch({ type: "UPDATE_SETTINGS", settings }),
    []
  );

  const undo = useCallback(() => dispatch({ type: "UNDO" }), []);
  const redo = useCallback(() => dispatch({ type: "REDO" }), []);

  // Deep find selected block and its path
  const selectedBlock = state.selectedBlockId
    ? findBlockDeep(state.document.blocks, state.selectedBlockId)
    : null;

  const selectedBlockPath = state.selectedBlockId
    ? findBlockPath(state.document.blocks, state.selectedBlockId)
    : null;

  return {
    document: state.document,
    blocks: state.document.blocks,
    selectedBlockId: state.selectedBlockId,
    selectedBlock,
    selectedBlockPath,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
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
  };
}
