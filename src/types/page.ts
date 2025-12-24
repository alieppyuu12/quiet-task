import type {
  PropertyValue,
  DatabaseSchemaProperty,
} from './database'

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
}
