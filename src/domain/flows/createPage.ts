import type { Page } from '../entities/Page'
import type { View } from '../entities/View'

type CreatePageInput = {
  parentId: string | null
  title?: string
  visibility?: 'private' | 'workspace'
  workspaceId?: string
  isDatabase?: boolean
  schema?: Page['schema']
  views?: View[]
}

type CreatePageContext = {
  now: number
  generateId: () => string
  nextOrder: number
}

export function createPage(
  input: CreatePageInput,
  context: CreatePageContext
): Page {
  const {
    parentId,
    title,
    visibility,
    workspaceId,
    isDatabase,
    schema,
    views,
  } = input

  const { now, generateId, nextOrder } = context

  return {
    id: generateId(),
    title: title ?? 'Untitled',
    parentId,

    createdAt: now,
    updatedAt: now,

    properties: undefined,

    isDatabase,
    schema,

    views,
    activeViewId: views && views.length > 0 ? views[0].id : undefined,

    visibility,
    workspaceId,

    isFavorite: false,
    lastOpenedAt: undefined,

    order: nextOrder,
  }
}
