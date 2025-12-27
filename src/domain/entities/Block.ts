export type BlockType =
  | 'paragraph'
  | 'heading1'
  | 'heading2'
  | 'todo'

export type Block = {
  id: string
  pageId: string

  type: BlockType
  content: string

  order: number
  checked?: boolean
}
