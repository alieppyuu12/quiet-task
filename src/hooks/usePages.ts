import { useEffect, useState } from 'react'
import type { Page, View } from '../types/page'

/* ================= TEMPLATES ================= */

export type PageTemplate = {
  defaultProperties?: Record<string, any>
  defaultBlocks?: {
    type: 'paragraph' | 'heading1' | 'heading2' | 'todo'
    content: string
    checked?: boolean
  }[]
}

export const TASK_TEMPLATE: PageTemplate = {
  defaultProperties: {
    status: { type: 'select', value: 'todo' },
  },
  defaultBlocks: [{ type: 'todo', content: '', checked: false }],
}

export const PROJECT_TEMPLATE: PageTemplate = {
  defaultBlocks: [
    { type: 'heading1', content: 'Project Overview' },
    { type: 'paragraph', content: 'Describe your project goals here...' },
    { type: 'heading2', content: 'Tasks' },
    { type: 'todo', content: '', checked: false },
  ],
}

/* ================= STORAGE ================= */

const STORAGE_KEY = 'qt.pages'

/* ================= DEFAULT VIEWS ================= */

const DEFAULT_VIEWS: View[] = [
  { id: 'view-table', name: 'Table', type: 'table', filters: [] },
  {
    id: 'view-board',
    name: 'Board',
    type: 'board',
    filters: [],
    options: { groupBy: 'status' },
  },
]

/* ================= HOOK ================= */

export function usePages() {
  const [pages, setPages] = useState<Page[]>([])
  const [activePageId, setActivePageId] = useState<string | null>('home')
  const [hydrated, setHydrated] = useState(false)

  /* ===== LOAD / SEED ===== */

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (raw) {
      const data = JSON.parse(raw)

      const loaded: Page[] = (data.pages || []).map((p: Page) =>
        p.isDatabase && !p.views
          ? { ...p, views: DEFAULT_VIEWS, activeViewId: DEFAULT_VIEWS[0].id }
          : p
      )

      setPages(loaded)
      setActivePageId(data.activePageId ?? 'home')
      setHydrated(true)
      return
    }

    const tasks: Page = {
      id: crypto.randomUUID(),
      title: 'Tasks',
      parentId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDatabase: true,
      schema: {
        status: { type: 'select', options: ['todo', 'doing', 'done'] },
        dueDate: { type: 'date' },
      },
      views: DEFAULT_VIEWS,
      activeViewId: DEFAULT_VIEWS[0].id,
      visibility: 'private',
      isFavorite: false,
      order: 0,
    }

    setPages([tasks])
    setActivePageId('home')

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ pages: [tasks], activePageId: 'home' })
    )

    setHydrated(true)
  }, [])

  /* ===== SAVE ===== */

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ pages, activePageId })
    )
  }, [pages, activePageId, hydrated])

  /* ================= ACTIONS ================= */

  function createPage(
    parentId: string | null = null,
    template?: PageTemplate,
    options?: {
      visibility?: 'private' | 'workspace'
      workspaceId?: string
    }
  ) {
    setPages(prev => {
      const siblings = prev.filter(p => p.parentId === parentId)
      const maxOrder =
        siblings.length > 0
          ? Math.max(...siblings.map(s => s.order ?? 0))
          : -1

      const page: Page = {
        id: crypto.randomUUID(),
        title: 'Untitled',
        parentId,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        properties: template?.defaultProperties,
        visibility: options?.visibility ?? 'private',
        workspaceId:
          options?.visibility === 'workspace'
            ? options.workspaceId
            : undefined,
        isFavorite: false,
        order: maxOrder + 1,
      }

      setActivePageId(page.id)
      return [...prev, page]
    })
  }

  function updatePageProperty(pageId: string, key: string, value: any) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId
          ? {
              ...p,
              properties: { ...p.properties, [key]: value },
              updatedAt: Date.now(),
            }
          : p
      )
    )
  }

  function updatePageTitle(pageId: string, title: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId ? { ...p, title, updatedAt: Date.now() } : p
      )
    )
  }

  function updateActiveView(databaseId: string, viewId: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === databaseId ? { ...p, activeViewId: viewId } : p
      )
    )
  }

  function markPageOpened(pageId: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId ? { ...p, lastOpenedAt: Date.now() } : p
      )
    )
  }

  function toggleFavorite(pageId: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId ? { ...p, isFavorite: !p.isFavorite } : p
      )
    )
  }

  function moveToPrivate(pageId: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId
          ? { ...p, visibility: 'private', workspaceId: undefined }
          : p
      )
    )
  }

  function moveToWorkspace(pageId: string, workspaceId: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId
          ? { ...p, visibility: 'workspace', workspaceId }
          : p
      )
    )
  }

  /* ===== DRAG & ORDER ===== */

  function movePage(pageId: string, newParentId: string | null) {
    setPages(prev => {
      const siblings = prev.filter(p => p.parentId === newParentId)
      const maxOrder =
        siblings.length > 0
          ? Math.max(...siblings.map(s => s.order ?? 0))
          : -1

      return prev.map(p =>
        p.id === pageId
          ? { ...p, parentId: newParentId, order: maxOrder + 1 }
          : p
      )
    })
  }

  function reorderPage(
    pageId: string,
    targetId: string,
    position: 'before' | 'after'
  ) {
    setPages(prev => {
      const page = prev.find(p => p.id === pageId)
      const target = prev.find(p => p.id === targetId)
      if (!page || !target || page.parentId !== target.parentId) return prev

      const siblings = prev
        .filter(p => p.parentId === page.parentId && p.id !== pageId)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

      const targetIndex = siblings.findIndex(p => p.id === targetId)
      const insertIndex =
        position === 'before' ? targetIndex : targetIndex + 1

      siblings.splice(insertIndex, 0, page)

      return prev.map(p => {
        const idx = siblings.findIndex(s => s.id === p.id)
        return idx !== -1 ? { ...p, order: idx } : p
      })
    })
  }

  return {
    pages,
    activePageId,
    setActivePageId,
    createPage,
    updatePageProperty,
    updatePageTitle,
    updateActiveView,
    markPageOpened,
    toggleFavorite,
    moveToPrivate,
    moveToWorkspace,
    movePage,
    reorderPage,
  }
}
