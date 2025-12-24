import { useEffect } from 'react'
import type { BlockType } from '../types/block'

type Item = {
  label: string
  type: BlockType
  keywords: string[]
}

const ITEMS: Item[] = [
  { label: 'Text', type: 'paragraph', keywords: ['text', 'p'] },
  { label: 'Heading 1', type: 'heading1', keywords: ['h1', 'heading'] },
  { label: 'Heading 2', type: 'heading2', keywords: ['h2', 'heading'] },
  { label: 'Todo', type: 'todo', keywords: ['todo', 'task'] },
]

type Props = {
  query: string
  activeIndex: number
  onSelect: (type: BlockType) => void
  onMove: (dir: 'up' | 'down') => void
  onClose: () => void
}

export function SlashMenu({
  query,
  activeIndex,
  onSelect,
  onMove,
  onClose,
}: Props) {
  const filtered = ITEMS.filter(item =>
    item.keywords.some(k => k.startsWith(query))
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        onMove('up')
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        onMove('down')
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        filtered[activeIndex] &&
          onSelect(filtered[activeIndex].type)
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, filtered])

  if (filtered.length === 0) return null

  return (
    <div
      style={{
        background: '#11161d',
        border: '1px solid #1f2937',
        borderRadius: 8,
        padding: 6,
        width: 220,
      }}
    >
      {filtered.map((item, i) => (
        <div
          key={item.type}
          style={{
            padding: '6px 8px',
            borderRadius: 6,
            background:
              i === activeIndex ? '#1f2937' : 'transparent',
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  )
}
