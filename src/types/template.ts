import type { PropertyValue } from './database'
import type { Block } from './block'

export type Template = {
  id: string
  name: string
  defaultProperties?: Record<string, PropertyValue>
  defaultBlocks?: Block[]
}
