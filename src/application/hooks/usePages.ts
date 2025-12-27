import { useEffect, useState } from "react";

import type { Page } from "@/domain/entities/Page";
import type { View } from "@/domain/entities/View";

import { createPage } from "@/domain/flows/createPage";
import { movePage } from "@/domain/flows/movePage";
import { reorderPage } from "@/domain/flows/reorderPage";

import { resolveView } from "@/domain/services/viewResolver";

import type { PropertyValue } from "../../types/database";

import { loadPages, savePages } from "@/application/adapters/localStorage";

type CreatePageOptions = {
  parentId: string | null;
  title?: string;
  visibility?: "private" | "workspace";
  workspaceId?: string;
  isDatabase?: boolean;
  schema?: Page["schema"];
  views?: View[];
};

export function usePages() {
  const [pages, setPages] = useState<Page[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const data = loadPages();
    setPages(data.pages);
    setActivePageId(data.activePageId);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    savePages({ pages, activePageId });
  }, [pages, activePageId, hydrated]);

  function createNewPage(options: CreatePageOptions) {
    setPages((prev) => {
      const siblings = prev.filter((p) => p.parentId === options.parentId);
      const nextOrder =
        siblings.length > 0
          ? Math.max(...siblings.map((p) => p.order ?? 0)) + 1
          : 0;

      const page = createPage(options, {
        now: Date.now(),
        generateId: () => crypto.randomUUID(),
        nextOrder,
      });

      setActivePageId(page.id);
      return [...prev, page];
    });
  }
  return {
  pages,
  activePageId,
  setActivePageId,
}

  function moveExistingPage(pageId: string, newParentId: string | null) {
    setPages((prev) =>
      movePage({
        pages: prev,
        pageId,
        newParentId,
      })
    );
  }

  function reorderExistingPage(
    pageId: string,
    targetId: string,
    position: "before" | "after"
  ) {
    setPages((prev) =>
      reorderPage({
        pages: prev,
        pageId,
        targetId,
        position,
      })
    );
  }

  function updatePageTitle(pageId: string, title: string) {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId ? { ...p, title, updatedAt: Date.now() } : p
      )
    );
  }

  function updatePageProperty(
    pageId: string,
    key: string,
    value: PropertyValue
  ) {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? {
              ...p,
              properties: {
                ...p.properties,
                [key]: value,
              },
              updatedAt: Date.now(),
            }
          : p
      )
    );
  }

  function getVisibleRows(database: Page, rows: Page[]) {
    const view = database.views?.find((v) => v.id === database.activeViewId);
    return resolveView(rows, view);
  }

  return {
    pages,
    activePageId,
    setActivePageId,

    createNewPage,
    moveExistingPage,
    reorderExistingPage,

    updatePageTitle,
    updatePageProperty,

    getVisibleRows,
  };
}
