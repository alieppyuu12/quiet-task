import type { Page } from '../entities/Page'

export type PageNode = Page & {
  children: PageNode[]
}

export function buildPageTree(pages: Page[]): PageNode[] {
  const map = new Map<string, PageNode>()

  for (const page of pages) {
    map.set(page.id, { ...page, children: [] })
  }

  const roots: PageNode[] = []

  for (const node of map.values()) {
    if (node.parentId) {
      const parent = map.get(node.parentId)
      parent?.children.push(node)
    } else {
      roots.push(node)
    }
  }

  return roots
}
