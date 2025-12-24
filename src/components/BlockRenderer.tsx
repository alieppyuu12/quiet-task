import type { Block } from '../types/block'

type Props = {
  block: Block
}

export function BlockRenderer({ block }: Props) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p style={{ margin: '8px 0', lineHeight: 1.6 }}>
          {block.content || <span style={{ opacity: 0.4 }}>Empty</span>}
        </p>
      )

    case 'todo':
      return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={block.checked} readOnly />
          <span>{block.content}</span>
        </div>
      )

    default:
      return null
  }
}
