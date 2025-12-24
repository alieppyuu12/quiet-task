import type { PageNode } from '../utils/buildPageTree'

type Props = {
  node: PageNode
  level: number
  activePageId: string | null
  onSelect: (id: string) => void
  onCreate: (parentId: string | null) => void
  collapsed: boolean
}

export function PageItem({
  node,
  level,
  activePageId,
  onSelect,
  onCreate,
  collapsed,
}: Props) {
  const isActive = node.id === activePageId

  return (
    <div>
      <div
        onClick={() => onSelect(node.id)}
        style={{
          padding: '6px 8px',
          paddingLeft: collapsed ? 8 : 8 + level * 12,
          borderRadius: 6,
          cursor: 'pointer',
          background: isActive
            ? 'rgba(124,58,237,0.15)'
            : 'transparent',
          color: isActive ? '#7c3aed' : 'inherit',
          fontWeight: isActive ? 600 : 400,
          marginBottom: 2,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {collapsed ? node.title[0] : node.title}
      </div>

      {!collapsed &&
        node.children.map(child => (
          <PageItem
            key={child.id}
            node={child}
            level={level + 1}
            activePageId={activePageId}
            onSelect={onSelect}
            onCreate={onCreate}
            collapsed={collapsed}
          />
        ))}
    </div>
  )
}
