import { useEffect, useMemo, useState } from 'react'
import type { Page } from '../types/page'

type Props = {
  pages: Page[]
  isOpen: boolean
  onClose: () => void
  onSelectPage: (id: string) => void
}

export function CommandPalette({
  pages,
  isOpen,
  onClose,
  onSelectPage,
}: Props) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!isOpen) {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  // ===== RECENT (TOP 5) =====
  const recentPages = useMemo(() => {
    return [...pages]
      .filter(p => p.lastOpenedAt)
      .sort((a, b) => (b.lastOpenedAt ?? 0) - (a.lastOpenedAt ?? 0))
      .slice(0, 5)
  }, [pages])

  // ===== SEARCH RESULT =====
  const results = useMemo(() => {
    if (!query.trim()) return recentPages

    return pages.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase())
    )
  }, [query, pages, recentPages])

  // ===== KEYBOARD =====
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(i =>
          Math.min(i + 1, results.length - 1)
        )
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(i => Math.max(i - 1, 0))
      }

      if (e.key === 'Enter') {
        const page = results[selectedIndex]
        if (page) {
          onSelectPage(page.id)
          onClose()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, results, selectedIndex])

  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 120,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 520,
          background: '#020617',
          borderRadius: 8,
          padding: 12,
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <input
          autoFocus
          placeholder="Search pages..."
          value={query}
          onChange={e => {
            setQuery(e.target.value)
            setSelectedIndex(0)
          }}
          style={{
            width: '100%',
            padding: '10px 12px',
            marginBottom: 8,
            borderRadius: 6,
            border: '1px solid #1f2937',
            background: '#020617',
            color: 'inherit',
          }}
        />

        {!query && recentPages.length > 0 && (
          <div
            style={{
              fontSize: 12,
              opacity: 0.6,
              marginBottom: 6,
            }}
          >
            Recent
          </div>
        )}

        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
          {results.map((p, i) => (
            <div
              key={p.id}
              onMouseEnter={() => setSelectedIndex(i)}
              onClick={() => {
                onSelectPage(p.id)
                onClose()
              }}
              style={{
                padding: '8px 10px',
                borderRadius: 6,
                cursor: 'pointer',
                background:
                  i === selectedIndex
                    ? '#1e1b4b'
                    : 'transparent',
              }}
            >
              {p.title || 'Untitled'}
            </div>
          ))}

          {results.length === 0 && (
            <div style={{ padding: 8, opacity: 0.5 }}>
              No results
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
