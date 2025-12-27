import type { Page } from '@/domain/entities/Page'

type StorageState = {
  pages: Page[]
  activePageId: string | null
}

const STORAGE_KEY = 'quietly.state'

export function loadPages(): StorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { pages: [], activePageId: null }
    }

    return JSON.parse(raw) as StorageState
  } catch {
    return { pages: [], activePageId: null }
  }
}

export function savePages(state: StorageState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // intentionally silent
  }
}
