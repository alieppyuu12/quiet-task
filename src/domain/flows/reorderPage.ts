import type { Page } from '../entities/Page'

type ReorderPosition = 'before' | 'after'

type ReorderPageInput = {
  pages: Page[]
  pageId: string
  targetId: string
  position: ReorderPosition
}

export function reorderPage(input: ReorderPageInput): Page[] {
  const { pages, pageId, targetId, position } = input

  const page = pages.find(p => p.id === pageId)
  const target = pages.find(p => p.id === targetId)

  if (!page || !target) return pages
  if (page.parentId !== target.parentId) return pages

  const siblings = pages
    .filter(p => p.parentId === page.parentId && p.id !== pageId)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

  const targetIndex = siblings.findIndex(p => p.id === targetId)
  const insertIndex =
    position === 'before' ? targetIndex : targetIndex + 1

  const reordered = [...siblings]
  reordered.splice(insertIndex, 0, page)

  return pages.map(p => {
    const index = reordered.findIndex(r => r.id === p.id)
    return index !== -1 ? { ...p, order: index } : p
  })
}
