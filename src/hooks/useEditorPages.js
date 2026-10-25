import { useRef, useState } from "react";
import { createPage, duplicatePage } from "../data/pages";
import useConfirm from "./useConfirm";

function useEditorPages({ initialTemplate, templates, maxPages }) {
  const confirm = useConfirm();
  const [pages, setPages] = useState(() => [createPage(1, initialTemplate)]);
  const [activePageId, setActivePageId] = useState(1);
  const nextPageIdRef = useRef(2);
  const activePage = pages.find((page) => page.id === activePageId) || pages[0];

  const handleProjectLoaded = (loadedPages) => {
    nextPageIdRef.current = loadedPages.length + 1;
    setActivePageId(1);
  };

  const resetProject = () => {
    const blankPages = [createPage(1, initialTemplate)];

    nextPageIdRef.current = 2;
    setPages(blankPages);
    setActivePageId(1);

    return blankPages;
  };

  const takePageId = () => {
    const id = nextPageIdRef.current;

    nextPageIdRef.current += 1;

    return id;
  };

  const insertPage = (newPage, afterPageId) => {
    setPages((previous) => {
      const index = previous.findIndex((page) => page.id === afterPageId);
      const next = [...previous];

      next.splice(index + 1, 0, newPage);

      return next;
    });
    setActivePageId(newPage.id);
  };

  const selectPage = (pageId) => {
    setActivePageId(pageId);
  };

  const addPage = (templateId, fallbackTemplate) => {
    if (pages.length >= maxPages) {
      return false;
    }

    const template =
      templates.find((item) => item.id === templateId) || fallbackTemplate;
    const newPage = createPage(takePageId(), template);

    insertPage(newPage, pages[pages.length - 1].id);
    return true;
  };

  const duplicateEditorPage = (pageId) => {
    const source = pages.find((page) => page.id === pageId);

    if (!source || pages.length >= maxPages) {
      return false;
    }

    insertPage(duplicatePage(source, takePageId()), pageId);
    return true;
  };

  const deletePage = async (pageId) => {
    const index = pages.findIndex((page) => page.id === pageId);

    if (index === -1 || pages.length <= 1) {
      return { deleted: false, wasActive: false };
    }

    const remaining = pages.filter((page) => page.id !== pageId);
    const neighborId = remaining[Math.min(index, remaining.length - 1)].id;
    const wasActive = pageId === activePageId;
    const confirmed = await confirm({
      title: "Delete this page?",
      message: "This page and its changes will be removed. This can't be undone.",
      confirmLabel: "Delete page",
      tone: "danger",
    });

    if (!confirmed) {
      return { deleted: false, wasActive: false };
    }

    if (wasActive) {
      setActivePageId(neighborId);
    }

    setPages((previous) =>
      previous.length <= 1
        ? previous
        : previous.filter((page) => page.id !== pageId),
    );

    return { deleted: true, wasActive };
  };

  const movePage = (pageId, direction) => {
    setPages((previous) => {
      const index = previous.findIndex((page) => page.id === pageId);
      const target = index + direction;

      if (index === -1 || target < 0 || target >= previous.length) {
        return previous;
      }

      const next = [...previous];

      [next[index], next[target]] = [next[target], next[index]];

      return next;
    });
  };

  return {
    pages,
    setPages,
    activePage,
    activePageId,
    handleProjectLoaded,
    resetProject,
    addPage,
    deletePage,
    duplicatePage: duplicateEditorPage,
    movePage,
    selectPage,
  };
}

export default useEditorPages;