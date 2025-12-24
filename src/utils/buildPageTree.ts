import type { Page } from '../types/page'

export type PageNode = Page & {
  children: PageNode[]
}

export function buildPageTree(pages: Page[]): PageNode[] {
  const map = new Map<string, PageNode>()

  pages.forEach(p => {
    map.set(p.id, { ...p, children: [] })
  })

  const roots: PageNode[] = []

  map.forEach(node => {
    if (node.parentId) {
      const parent = map.get(node.parentId)
      parent?.children.push(node)
    } else {
      roots.push(node)
    }
  })

  return roots
}
