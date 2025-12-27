'use client'

import { useWorkspace } from '@/application/workspace/WorkspaceContext'

export function SearchOverlay() {
  const { goHome } = useWorkspace()

  return (
    <div
      onClick={goHome}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#111',
          padding: 24,
          borderRadius: 8,
          width: 520,
        }}
      >
        <input
          autoFocus
          placeholder="Search..."
          style={{
            width: '100%',
            padding: 12,
            background: '#000',
            color: '#fff',
            border: '1px solid #333',
          }}
        />
      </div>
    </div>
  )
}
