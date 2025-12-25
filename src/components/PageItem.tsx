import { useState } from 'react'
import type { PageNode } from '../utils/buildPageTree'

type Props = {
  node: PageNode
  level: number
  activePageId: string | null
  collapsed: boolean
  onSelect: (id: string) => void
  onCreate: (parentId: string | null) => void
  onMovePage?: (pageId: string, parentId: string | null) => void
  onReorderPage?: (
    pageId: string,
    targetId: string,
    position: 'before' | 'after'
  ) => void
}

export function PageItem({
  node,
  level,
  activePageId,
  collapsed,
  onSelect,
  onCreate,
  onMovePage,
  onReorderPage,
}: Props) {
  const [expanded, setExpanded] = useState(true)

  const isActive = node.id === activePageId
  const hasChildren = node.children.length > 0

  function onDragStart(e: React.DragEvent) {
    e.stopPropagation()
    e.dataTransfer.setData('text/page', node.id)
  }

  function onDragOver(e: React.DragEvent) {
    e.preventDefault()
  }

  function onDropReorder(e: React.DragEvent) {
    e.preventDefault()
    const draggedId = e.dataTransfer.getData('text/page')
    if (!draggedId || draggedId === node.id) return
    onReorderPage?.(draggedId, node.id, 'after')
  }

  function onDropAsChild(e: React.DragEvent) {
    e.preventDefault()
    const draggedId = e.dataTransfer.getData('text/page')
    if (!draggedId || draggedId === node.id) return
    onMovePage?.(draggedId, node.id)
    setExpanded(true)
  }

  return (
    <div>
      <div
        draggable
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDrop={onDropReorder}
        onClick={() => onSelect(node.id)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 6px',
          paddingLeft: collapsed ? 6 : 8 + level * 12,
          borderRadius: 6,
          cursor: 'pointer',
          background: isActive ? '#1e293b' : 'transparent',
        }}
      >
        {!collapsed && hasChildren && (
          <span
            onClick={e => {
              e.stopPropagation()
              setExpanded(v => !v)
            }}
            style={{ width: 14, opacity: 0.6 }}
          >
            {expanded ? '▾' : '▸'}
          </span>
        )}

        {!collapsed && (
          <span style={{ flex: 1, whiteSpace: 'nowrap' }}>
            {node.title || 'Untitled'}
          </span>
        )}

        {!collapsed && (
          <button
            onClick={e => {
              e.stopPropagation()
              onCreate(node.id)
              setExpanded(true)
            }}
            style={{
              background: 'transparent',
              border: 'none',
              opacity: 0.5,
              cursor: 'pointer',
            }}
          >
            +
          </button>
        )}
      </div>

      <div
        onDragOver={onDragOver}
        onDrop={onDropAsChild}
        style={{
          height: 4,
          marginLeft: collapsed ? 0 : 12 + level * 12,
        }}
      />

      {expanded &&
        node.children.map(child => (
          <PageItem
            key={child.id}
            node={child}
            level={level + 1}
            activePageId={activePageId}
            collapsed={collapsed}
            onSelect={onSelect}
            onCreate={onCreate}
            onMovePage={onMovePage}
            onReorderPage={onReorderPage}
          />
        ))}
    </div>
  )
}
