import type { Page } from '../types/page'

export function getRecentPages(pages: Page[]) {
  return pages
    .filter(p => p.lastOpenedAt)
    .sort(
      (a, b) =>
        (b.lastOpenedAt ?? 0) - (a.lastOpenedAt ?? 0)
    )
    .slice(0, 10)
}

export function getFavoritePages(pages: Page[]) {
  return pages.filter(p => p.isFavorite)
}

export function getPrivatePages(pages: Page[]) {
  return pages.filter(p => p.visibility === 'private')
}

export function getWorkspacePages(
  pages: Page[],
  workspaceId: string
) {
  return pages.filter(
    p =>
      p.visibility === 'workspace' &&
      p.workspaceId === workspaceId
  )
}
