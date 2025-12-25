import type {
  PropertyValue,
  DatabaseSchemaProperty,
} from './database'

export type ViewType = 'table' | 'board'

export type View = {
  id: string
  name: string
  type: ViewType
  filters: {
    property: string
    value: any
  }[]
  sorts?: {
    property: string
    direction: 'asc' | 'desc'
  }[]
  options?: {
    groupBy?: string
  }
}

export type Page = {
  id: string
  title: string
  parentId: string | null
  createdAt: number
  updatedAt: number

  // content
  properties?: Record<string, PropertyValue>

  // database only
  isDatabase?: boolean
  schema?: Record<string, DatabaseSchemaProperty>

  // views (phase 6)
  views?: View[]
  activeViewId?: string

  // sidebar meta
  visibility?: 'private' | 'workspace'
  workspaceId?: string
  isFavorite?: boolean
  lastOpenedAt?: number

  // ordering (drag & drop)
  order?: number
}
