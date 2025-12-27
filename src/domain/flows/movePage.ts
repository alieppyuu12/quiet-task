import type { Page } from '../entities/Page'

type MovePageInput = {
  pages: Page[]
  pageId: string
  newParentId: string | null
}

export function movePage(input: MovePageInput): Page[] {
  const { pages, pageId, newParentId } = input

  const page = pages.find(p => p.id === pageId)
  if (!page) return pages

  const siblings = pages.filter(p => p.parentId === newParentId)
  const nextOrder =
    siblings.length > 0
      ? Math.max(...siblings.map(p => p.order ?? 0)) + 1
      : 0

  return pages.map(p =>
    p.id === pageId
      ? {
          ...p,
          parentId: newParentId,
          order: nextOrder,
        }
      : p
  )
}
