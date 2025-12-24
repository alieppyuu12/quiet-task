import { useState, useEffect, useRef } from 'react'
import { usePages } from './hooks/usePages'
import { useBlocks } from './hooks/useBlocks'
import { Sidebar } from './components/sidebar'
import { BlockEditor } from './components/BlockEditor'
import './App.css'

function App() {
  const {
    pages,
    activePageId,
    setActivePageId,
    createPage,
    updatePageProperty,
    updatePageTitle,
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

  const [focusId, setFocusId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleValue, setTitleValue] = useState('')

  const mainRef = useRef<HTMLDivElement>(null)

  const activePage = pages.find(p => p.id === activePageId) ?? null
  const isDatabase = !!activePage && activePage.isDatabase === true

  const databaseRows = isDatabase
    ? pages.filter(p => p.parentId === activePage!.id)
    : []

  // ================= AUTO BOOTSTRAP BLOCK =================
  useEffect(() => {
    if (!activePage) return
    if (isDatabase) return
    if (blocks.length > 0) return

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

  // ================= KEYBOARD NAV =================
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isCmd = e.metaKey || e.ctrlKey

      // CMD / CTRL + N → NEW PAGE
      if (isCmd && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        createPage(null)
        return
      }

      // ESC → BLUR INPUT
      if (e.key === 'Escape') {
        const active = document.activeElement as HTMLElement | null
        active?.blur()
        setEditingTitle(false)
        return
      }

      // JANGAN GANGGU INPUT
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return
      }

      // SIDEBAR UP / DOWN
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        if (!activePageId) return

        const flat = pages.filter(p => !p.parentId)
        const idx = flat.findIndex(p => p.id === activePageId)
        if (idx === -1) return

        const next =
          e.key === 'ArrowDown'
            ? flat[idx + 1]
            : flat[idx - 1]

        if (next) setActivePageId(next.id)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pages, activePageId])

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar
        pages={pages}
        activePageId={activePageId}
        onSelect={setActivePageId}
        onCreate={() => createPage(null)}
      />

      <main
        ref={mainRef}
        style={{
          flex: 1,
          padding: '48px 64px',
          overflowY: 'auto',
        }}
      >
        {!activePage && <p>Select or create a page</p>}

        {activePage && (
          <>
            {/* ===== INLINE TITLE ===== */}
            {!isDatabase ? (
              editingTitle ? (
                <input
                  value={titleValue}
                  autoFocus
                  onChange={e => setTitleValue(e.target.value)}
                  onBlur={() => {
                    updatePageTitle(
                      activePage.id,
                      titleValue || 'Untitled'
                    )
                    setEditingTitle(false)
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      updatePageTitle(
                        activePage.id,
                        titleValue || 'Untitled'
                      )
                      setEditingTitle(false)
                    }
                    if (e.key === 'Escape') {
                      setEditingTitle(false)
                    }
                  }}
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    border: 'none',
                    background: 'transparent',
                    color: 'inherit',
                    width: '100%',
                    marginBottom: 24,
                  }}
                />
              ) : (
                <h1
                  style={{ cursor: 'text', marginBottom: 24 }}
                  onClick={() => {
                    setTitleValue(activePage.title)
                    setEditingTitle(true)
                  }}
                >
                  {activePage.title}
                </h1>
              )
            ) : (
              <h1 style={{ marginBottom: 24 }}>
                {activePage.title}
              </h1>
            )}

            {/* ===== DATABASE VIEW ===== */}
            {isDatabase && (
              <ul>
                {databaseRows.map(row => (
                  <li key={row.id}>
                    <span
                      style={{ cursor: 'pointer' }}
                      onClick={() => setActivePageId(row.id)}
                    >
                      {row.title}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* ===== PAGE EDITOR ===== */}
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
