'use client'

import { useState } from 'react'

export type WorkspaceMode =
  | 'empty'
  | 'home'
  | 'page'
  | 'search'
  | 'create'

type WorkspaceState = {
  mode: WorkspaceMode
  activePageId?: string
}

export function useWorkspace() {
  const [state, setState] = useState<WorkspaceState>({
    mode: 'home',
  })

  function openHome() {
    setState({ mode: 'home' })
  }

  function openPage(pageId: string) {
    setState({
      mode: 'page',
      activePageId: pageId,
    })
  }

  function openSearch() {
    setState({ mode: 'search' })
  }

  function openCreate() {
    setState({ mode: 'create' })
  }

  function reset() {
    setState({ mode: 'empty' })
  }

  return {
    mode: state.mode,
    activePageId: state.activePageId,

    openHome,
    openPage,
    openSearch,
    openCreate,
    reset,
  }
}
