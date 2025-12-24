import { useEffect, useState } from 'react'
import type { Page } from '../types/page'

const STORAGE_KEY = 'qt.pages'

export function usePages() {
  const [pages, setPages] = useState<Page[]>([])
  const [activePageId, setActivePageId] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)

  // ================= LOAD / SEED =================
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (raw) {
      const data = JSON.parse(raw)
      setPages(data.pages || [])
      setActivePageId(data.activePageId || null)
      setHydrated(true)
      return
    }

    const tasksDatabase: Page = {
      id: crypto.randomUUID(),
      title: 'Tasks',
      parentId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDatabase: true,
      schema: {
        status: {
          type: 'select',
          options: ['todo', 'doing', 'done'],
        },
        dueDate: {
          type: 'date',
        },
      },
    }

    setPages([tasksDatabase])
    setActivePageId(tasksDatabase.id)

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        pages: [tasksDatabase],
        activePageId: tasksDatabase.id,
      })
    )

    setHydrated(true)
  }, [])

  // ================= SAVE =================
  useEffect(() => {
    if (!hydrated) return

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ pages, activePageId })
    )
  }, [pages, activePageId, hydrated])

  // ================= ACTIONS =================
  function createPage(parentId: string | null = null) {
    const page: Page = {
      id: crypto.randomUUID(),
      title: 'Untitled',
      parentId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    setPages(p => [...p, page])
    setActivePageId(page.id)
  }

  function updatePageProperty(
    pageId: string,
    key: string,
    value: any
  ) {
    setPages(prev =>
      prev.map(p =>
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
    )
  }

  function updatePageTitle(pageId: string, title: string) {
    setPages(prev =>
      prev.map(p =>
        p.id === pageId
          ? { ...p, title, updatedAt: Date.now() }
          : p
      )
    )
  }

  return {
    pages,
    activePageId,
    setActivePageId,
    createPage,
    updatePageProperty,
    updatePageTitle, // ✅ FIX
  }
}
