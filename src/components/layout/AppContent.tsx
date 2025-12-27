'use client'

import { useWorkspace } from '@/application/workspace/WorkspaceContext'

import { HomeView } from '@/components/home/HomeView'
import { EmptyWorkspace } from '@/components/home/EmptyWorkspace'
import { EditorView } from '@/components/editor/EditorView'
import { SearchOverlay } from '@/components/search/SearchOverlay'
import { CreatePageModal } from '@/components/create/CreatePageModal'

export function AppContent() {
  const { mode, activePageId } = useWorkspace()

  if (mode === 'empty') return <EmptyWorkspace />
  if (mode === 'home') return <HomeView />
  if (mode === 'page' && activePageId)
    return <EditorView pageId={activePageId} />
  if (mode === 'search') return <SearchOverlay />
  if (mode === 'create') return <CreatePageModal />

  return null
}
