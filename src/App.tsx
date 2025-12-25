import { useEffect, useRef, useState } from 'react'
import { usePages, TASK_TEMPLATE } from './hooks/usePages'
import { useBlocks } from './hooks/useBlocks'

import { Sidebar } from './components/sidebar'
import { PageMenu } from './components/PageMenu'
import { BlockEditor } from './components/BlockEditor'
import { DatabaseTable } from './components/DatabaseTable'
import { DatabaseBoard } from './components/DatabaseBoard'
import { CommandPalette } from './components/CommandPalette'
import { TemplatePicker } from './components/TemplatePicker'

import { applyView } from './utils/applyView'

import './App.css'

function App() {
  /* ================= DATA ================= */

  const {
    pages,
    activePageId,
    setActivePageId,
    createPage,
    updatePageProperty,
    updatePageTitle,
    updateActiveView,
    markPageOpened,
    toggleFavorite,
    moveToPrivate,
    moveToWorkspace,
  } = usePages()

  const {
    blocks,
    addBlock,
    updateBlock,
    updateBlockType,
    insertBlockAfter,
    removeBlock,
    toggleTodo,
  } = useBlocks(activePageId)

  /* ================= UI STATE ================= */

  const [focusId, setFocusId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleValue, setTitleValue] = useState('')
  const [commandOpen, setCommandOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [templateOpen, setTemplateOpen] = useState(false)

  const mainRef = useRef<HTMLDivElement>(null)

  /* ================= DERIVED ================= */

  const activePage = pages.find(p => p.id === activePageId) ?? null
  const isDatabase = !!activePage?.isDatabase

  const databaseRows = isDatabase
    ? pages.filter(p => p.parentId === activePage!.id)
    : []

  const activeView = activePage?.views?.find(
    v => v.id === activePage.activeViewId
  )

  const visibleRows = isDatabase
    ? applyView(databaseRows, activeView)
    : []

  const recentPages = [...pages]
    .filter(p => p.lastOpenedAt)
    .sort((a, b) => (b.lastOpenedAt ?? 0) - (a.lastOpenedAt ?? 0))
    .slice(0, 8)

  const favoritePages = pages.filter(p => p.isFavorite)

  /* ================= SIDE EFFECTS ================= */

  useEffect(() => {
    if (!activePageId || activePageId === 'home') return
    markPageOpened(activePageId)
  }, [activePageId])

  useEffect(() => {
    if (!activePage || isDatabase || blocks.length > 0) return

    const templateBlocks =
      activePage.properties?.status
        ? TASK_TEMPLATE.defaultBlocks
        : undefined

    if (templateBlocks?.length) {
      templateBlocks.forEach((tb, index) =>
        addBlock({
          id: crypto.randomUUID(),
          pageId: activePage.id,
          type: tb.type,
          content: tb.content,
          checked: tb.checked,
          order: index,
        })
      )
      setFocusId(null)
      return
    }

    const id = crypto.randomUUID()
    addBlock({
      id,
      pageId: activePage.id,
      type: 'paragraph',
      content: '',
      order: 0,
    })
    setFocusId(id)
  }, [activePageId])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isCmd = e.metaKey || e.ctrlKey

      if (isCmd && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen(true)
        return
      }

      if (isCmd && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        createPage(null)
        return
      }

      if (e.key === 'Escape') {
        setCommandOpen(false)
        setEditingTitle(false)
        setMenuOpen(false)
        setTemplateOpen(false)
        ;(document.activeElement as HTMLElement | null)?.blur()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pages, activePageId])

  /* ================= RENDER ================= */

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar
        pages={pages}
        activePageId={activePageId}
        onSelect={setActivePageId}
        onCreate={() => createPage(null)}
      />

      <CommandPalette
        pages={pages}
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectPage={setActivePageId}
      />

      <main
        ref={mainRef}
        style={{ flex: 1, padding: '48px 64px', overflowY: 'auto' }}
      >
        {/* HOME */}
        {activePageId === 'home' && (
          <>
            <h1 style={{ marginBottom: 24 }}>Home</h1>

            {recentPages.length > 0 && (
              <section style={{ marginBottom: 32 }}>
                <h3 style={{ marginBottom: 12, opacity: 0.8 }}>Recent</h3>
                {recentPages.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setActivePageId(p.id)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 6,
                      cursor: 'pointer',
                      marginBottom: 6,
                      background: '#020617',
                    }}
                  >
                    {p.title || 'Untitled'}
                  </div>
                ))}
              </section>
            )}

            {favoritePages.length > 0 && (
              <section>
                <h3 style={{ marginBottom: 12, opacity: 0.8 }}>
                  Favorites
                </h3>
                {favoritePages.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setActivePageId(p.id)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 6,
                      cursor: 'pointer',
                      marginBottom: 6,
                      background: '#020617',
                    }}
                  >
                    ⭐ {p.title || 'Untitled'}
                  </div>
                ))}
              </section>
            )}
          </>
        )}

        {/* PAGE / DATABASE */}
        {activePage && activePageId !== 'home' && (
          <>
            {/* HEADER */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: isDatabase ? 16 : 24,
              }}
            >
              {!isDatabase ? (
                editingTitle ? (
                  <input
                    value={titleValue}
                    autoFocus
                    onChange={e => setTitleValue(e.target.value)}
                    onBlur={() => {
                      updatePageTitle(activePage.id, titleValue || 'Untitled')
                      setEditingTitle(false)
                    }}
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      border: 'none',
                      background: 'transparent',
                      width: '100%',
                    }}
                  />
                ) : (
                  <h1
                    style={{ cursor: 'text', flex: 1 }}
                    onClick={() => {
                      setTitleValue(activePage.title)
                      setEditingTitle(true)
                    }}
                  >
                    {activePage.title}
                  </h1>
                )
              ) : (
                <h1 style={{ flex: 1 }}>{activePage.title}</h1>
              )}

              <button
                onClick={() => setMenuOpen(v => !v)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                ⋯
              </button>

              {menuOpen && (
                <PageMenu
                  page={activePage}
                  onClose={() => setMenuOpen(false)}
                  onToggleFavorite={() => toggleFavorite(activePage.id)}
                  onMovePrivate={() => moveToPrivate(activePage.id)}
                  onMoveWorkspace={() =>
                    moveToWorkspace(activePage.id, 'ws-personal')
                  }
                  onDelete={() => setActivePageId('home')}
                />
              )}
            </div>

            {/* DATABASE */}
            {isDatabase && (
              <>
                <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                  <select
                    value={activePage.activeViewId}
                    onChange={e =>
                      updateActiveView(activePage.id, e.target.value)
                    }
                  >
                    {activePage.views?.map(v => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>

                  <button onClick={() => setTemplateOpen(true)}>
                    + New
                  </button>
                </div>

                {templateOpen && (
                  <TemplatePicker
                    onClose={() => setTemplateOpen(false)}
                    onSelect={template => {
                      createPage(activePage.id, template)
                      setTemplateOpen(false)
                    }}
                  />
                )}

                {activeView?.type === 'board' ? (
                  <DatabaseBoard
                    database={activePage}
                    rows={visibleRows}
                    onSelectRow={setActivePageId}
                    onUpdateProperty={updatePageProperty}
                  />
                ) : (
                  <DatabaseTable
                    database={activePage}
                    rows={visibleRows}
                    onSelectRow={setActivePageId}
                    onUpdateProperty={updatePageProperty}
                  />
                )}
              </>
            )}

            {/* PAGE EDITOR */}
            {!isDatabase &&
              blocks.map((block, i) => (
                <BlockEditor
                  key={block.id}
                  block={block}
                  autoFocus={block.id === focusId}
                  onChange={updateBlock}
                  onSelectType={updateBlockType}
                  onToggleTodo={toggleTodo}
                  onEnter={() => insertBlockAfter(block.id)}
                  onBackspaceEmpty={() => removeBlock(block.id)}
                  onArrowUp={() =>
                    setFocusId(blocks[i - 1]?.id ?? null)
                  }
                  onArrowDown={() =>
                    setFocusId(blocks[i + 1]?.id ?? null)
                  }
                />
              ))}
          </>
        )}
      </main>
    </div>
  )
}

export default App
