'use client'

import { useWorkspace } from '@/application/workspace/WorkspaceContext'

export function Sidebar() {
  const ws = useWorkspace()

  return (
    <aside style={{ width: 240, padding: 12 }}>
      <div onClick={ws.goHome}>Home</div>
      <div onClick={() => ws.openPage('tasks')}>Tasks</div>
      <div onClick={ws.openSearch}>Search</div>
      <div onClick={ws.openCreate}>+ Add new</div>
    </aside>
  )
}
