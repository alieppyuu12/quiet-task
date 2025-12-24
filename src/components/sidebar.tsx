import { useState } from 'react'
import type { Page } from '../types/page'
import { buildPageTree } from '../utils/buildPageTree'
import { PageItem } from './PageItem'

type Props = {
  pages: Page[]
  activePageId: string | null
  onSelect: (id: string) => void
  onCreate: (parentId: string | null) => void
}

export function Sidebar({
  pages,
  activePageId,
  onSelect,
  onCreate,
}: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const tree = buildPageTree(pages)

  return (
    <aside
      style={{
        width: collapsed ? 64 : 240,
        transition: 'width 0.15s ease',
        borderRight: '1px solid #1f2937',
        padding: 8,
        overflow: 'hidden',
        background: '#020617',
      }}
    >
      {/* ===== TOP BAR ===== */}
      <div
        style={{
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        {!collapsed && (
          <strong style={{ fontSize: 14, opacity: 0.8 }}>
            Quiet Task
          </strong>
        )}

        <button
          onClick={() => setCollapsed(v => !v)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'inherit',
            fontSize: 16,
          }}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* ===== CREATE PAGE ===== */}
      <button
        onClick={() => onCreate(null)}
        style={{
          width: '100%',
          marginBottom: 12,
          padding: '6px 8px',
          borderRadius: 6,
          border: '1px solid #1f2937',
          background: 'transparent',
          color: 'inherit',
          cursor: 'pointer',
        }}
      >
        {collapsed ? '+' : '+ New Page'}
      </button>

      {/* ===== PAGE TREE ===== */}
      <div>
        {tree.map(node => (
          <PageItem
            key={node.id}
            node={node}
            level={0}
            activePageId={activePageId}
            onSelect={onSelect}
            onCreate={onCreate}
            collapsed={collapsed}
          />
        ))}
      </div>
    </aside>
  )
}
