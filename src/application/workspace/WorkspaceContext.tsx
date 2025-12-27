'use client'

import { createContext, useContext, useState } from 'react'

type WorkspaceMode = 'empty' | 'home' | 'page' | 'search' | 'create'

type WorkspaceState = {
  mode: WorkspaceMode
  activePageId?: string
  goHome: () => void
  openPage: (id: string) => void
  openSearch: () => void
  openCreate: () => void
}

const WorkspaceContext = createContext<WorkspaceState | null>(null)

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<WorkspaceMode>('home')
  const [activePageId, setActivePageId] = useState<string | undefined>()

  return (
    <WorkspaceContext.Provider
      value={{
        mode,
        activePageId,
        goHome() {
          setMode('home')
          setActivePageId(undefined)
        },
        openPage(id) {
          setMode('page')
          setActivePageId(id)
        },
        openSearch() {
          setMode('search')
        },
        openCreate() {
          setMode('create')
        },
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) throw new Error('WorkspaceProvider missing')
  return ctx
}
