import { useCallback, useRef, useState } from "react";

const MAX_HISTORY = 50;
const UPDATE_MERGE_MS = 700;
const EMPTY_HISTORY = { past: [], future: [] };

function getLayoutSnapshot(page) {
  return {
    layoutOverrides: page.layoutOverrides,
    layerOrder: page.layerOrder,
    isBorderVisible: page.isBorderVisible,
    customElements: page.customElements,
  };
}

function useLayoutHistory({ page, updatePage }) {
  const [histories, setHistories] = useState({});
  const lastUpdateRef = useRef({ id: null, time: 0 });
  const activeHistory = histories[page.id] || EMPTY_HISTORY;

  const resetUpdateMerge = useCallback(() => {
    lastUpdateRef.current = { id: null, time: 0 };
  }, []);

  const clearHistory = useCallback(() => {
    setHistories({});
  }, []);

  const removePageHistory = useCallback((pageId) => {
    setHistories((previous) => {
      const next = { ...previous };

      delete next[pageId];

      return next;
    });
  }, []);

  const recordHistory = useCallback(() => {
    const snapshot = getLayoutSnapshot(page);
    const pageId = page.id;

    resetUpdateMerge();
    setHistories((previous) => {
      const current = previous[pageId] || EMPTY_HISTORY;

      return {
        ...previous,
        [pageId]: {
          past: [...current.past, snapshot].slice(-MAX_HISTORY),
          future: [],
        },
      };
    });
  }, [page, resetUpdateMerge]);

  const recordElementUpdate = useCallback(
    (elementId) => {
      const now = Date.now();
      const last = lastUpdateRef.current;

      if (last.id !== elementId || now - last.time > UPDATE_MERGE_MS) {
        recordHistory();
      }

      lastUpdateRef.current = { id: elementId, time: now };
    },
    [recordHistory],
  );

  const undo = useCallback(() => {
    if (activeHistory.past.length === 0) {
      return;
    }

    const pageId = page.id;
    const previousSnapshot = activeHistory.past[activeHistory.past.length - 1];
    const currentSnapshot = getLayoutSnapshot(page);

    resetUpdateMerge();
    setHistories((previous) => ({
      ...previous,
      [pageId]: {
        past: activeHistory.past.slice(0, -1),
        future: [...activeHistory.future, currentSnapshot],
      },
    }));
    updatePage(pageId, previousSnapshot);
  }, [activeHistory, page, resetUpdateMerge, updatePage]);

  const redo = useCallback(() => {
    if (activeHistory.future.length === 0) {
      return;
    }

    const pageId = page.id;
    const nextSnapshot = activeHistory.future[activeHistory.future.length - 1];
    const currentSnapshot = getLayoutSnapshot(page);

    resetUpdateMerge();
    setHistories((previous) => ({
      ...previous,
      [pageId]: {
        past: [...activeHistory.past, currentSnapshot],
        future: activeHistory.future.slice(0, -1),
      },
    }));
    updatePage(pageId, nextSnapshot);
  }, [activeHistory, page, resetUpdateMerge, updatePage]);

  return {
    activeHistory,
    clearHistory,
    recordHistory,
    recordElementUpdate,
    removePageHistory,
    resetUpdateMerge,
    undo,
    redo,
  };
}

export default useLayoutHistory;