'use client'

import { useWorkspace } from '@/application/workspace/WorkspaceContext'

export function CreatePageModal() {
  const { openPage, goHome } = useWorkspace()

  function createTaskPage() {
    openPage('new-page')
  }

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
        <h3 style={{ marginBottom: 12 }}>Create new</h3>

        <div onClick={createTaskPage}>
          Empty page
        </div>
      </div>
    </div>
  )
}
