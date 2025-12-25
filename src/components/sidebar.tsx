import { useState } from 'react'
import type { Page } from '../types/page'
import { buildPageTree } from '../utils/buildPageTree'
import { PageItem } from './PageItem'
import { usePages } from '../hooks/usePages'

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

  /* ================= ACTIONS ================= */

  const { movePage, reorderPage } = usePages()

  /* ================= DATA QUERY ================= */

  const favoritePages = pages.filter(p => p.isFavorite)

  const privatePages = pages.filter(
    p =>
      !p.parentId &&
      (p.visibility === 'private' || !p.visibility)
  )

  const workspacePages = pages.filter(
    p =>
      !p.parentId &&
      p.visibility === 'workspace' &&
      p.workspaceId === 'ws-personal'
  )

  const privateTree = buildPageTree(privatePages)
  const workspaceTree = buildPageTree(workspacePages)

  /* ================= RENDER ================= */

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
          marginBottom: 16,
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

      {/* ===== FAVORITES ===== */}
      {favoritePages.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {!collapsed && (
            <div
              style={{
                fontSize: 12,
                opacity: 0.6,
                marginBottom: 6,
              }}
            >
              Favorites
            </div>
          )}

          {favoritePages.map(p => (
            <div
              key={p.id}
              onClick={() => onSelect(p.id)}
              style={{
                padding: '4px 8px',
                borderRadius: 4,
                cursor: 'pointer',
                background:
                  p.id === activePageId
                    ? '#1e1b4b'
                    : 'transparent',
              }}
            >
              {collapsed ? '⭐' : p.title || 'Untitled'}
            </div>
          ))}
        </div>
      )}

      {/* ===== PRIVATE ===== */}
      <div style={{ marginBottom: 16 }}>
        {!collapsed && (
          <div
            style={{
              fontSize: 12,
              opacity: 0.6,
              marginBottom: 6,
            }}
          >
            Private
          </div>
        )}

        {/* HOME */}
        <div
          onClick={() => onSelect('home')}
          style={{
            padding: '6px 8px',
            marginBottom: 12,
            borderRadius: 6,
            cursor: 'pointer',
            background:
              activePageId === 'home'
                ? '#1e1b4b'
                : 'transparent',
          }}
        >
          {collapsed ? '🏠' : 'Home'}
        </div>

        {privateTree.map(node => (
          <PageItem
            key={node.id}
            node={node}
            level={0}
            activePageId={activePageId}
            onSelect={onSelect}
            onCreate={onCreate}
            collapsed={collapsed}
            onMovePage={movePage}
            onReorderPage={reorderPage}
          />
        ))}
      </div>

      {/* ===== WORKSPACE ===== */}
      <div>
        {!collapsed && (
          <div
            style={{
              fontSize: 12,
              opacity: 0.6,
              marginBottom: 6,
            }}
          >
            Personal
          </div>
        )}

        {workspaceTree.map(node => (
          <PageItem
            key={node.id}
            node={node}
            level={0}
            activePageId={activePageId}
            onSelect={onSelect}
            onCreate={onCreate}
            collapsed={collapsed}
            onMovePage={movePage}
            onReorderPage={reorderPage}
          />
        ))}
      </div>
    </aside>
  )
}
