import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { Block, BlockType } from '../types/block'
import { SlashMenu } from './SlashMenu'

type Props = {
  block: Block
  autoFocus?: boolean
  onToggleTodo: (id: string) => void
  onChange: (id: string, value: string) => void
  onEnter: (id: string) => void
  onBackspaceEmpty: (id: string) => void
  onArrowUp: (id: string) => void
  onArrowDown: (id: string) => void
  onSelectType: (id: string, type: BlockType) => void
}

export function BlockEditor({
  block,
  autoFocus,
  onToggleTodo,
  onChange,
  onEnter,
  onBackspaceEmpty,
  onArrowUp,
  onArrowDown,
  onSelectType,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  // ===== SLASH COMMAND STATE =====
  const [showSlash, setShowSlash] = useState(false)
  const [slashQuery, setSlashQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const isTodo = block.type === 'todo'

  // ===== AUTO FOCUS =====
  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  // ===== KEY HANDLER =====
  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    // ESC → close slash
    if (showSlash && e.key === 'Escape') {
      e.preventDefault()
      resetSlash()
      return
    }

    // ENTER
    if (e.key === 'Enter') {
      e.preventDefault()

      // Heading → turun ke paragraph
      if (block.type === 'heading1' || block.type === 'heading2') {
        onEnter(block.id)
        return
      }

      // Todo behavior
      if (block.type === 'todo') {
        if (block.content === '') {
          onSelectType(block.id, 'paragraph')
        } else {
          onEnter(block.id)
        }
        return
      }

      // Default
      onEnter(block.id)
      return
    }

    // BACKSPACE EMPTY
    if (e.key === 'Backspace' && block.content === '') {
      e.preventDefault()
      onBackspaceEmpty(block.id)
      return
    }

    // ARROW NAV
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      onArrowUp(block.id)
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      onArrowDown(block.id)
      return
    }
  }

  // ===== CHANGE HANDLER =====
  function handleChange(value: string) {
    onChange(block.id, value)

    // Quick inline commands
    if (value === '/h1') {
      onSelectType(block.id, 'heading1')
      resetSlash()
      return
    }

    if (value === '/h2') {
      onSelectType(block.id, 'heading2')
      resetSlash()
      return
    }

    if (value === '/todo') {
      onSelectType(block.id, 'todo')
      resetSlash()
      return
    }

    // Slash menu
    if (value.startsWith('/')) {
      setShowSlash(true)
      setSlashQuery(value.slice(1))
      setActiveIndex(0)
    } else {
      resetSlash()
    }
  }

  function resetSlash() {
    setShowSlash(false)
    setSlashQuery('')
    setActiveIndex(0)
  }

  // ===== STYLE =====
  const fontSize =
    block.type === 'heading1'
      ? 32
      : block.type === 'heading2'
      ? 24
      : 16

  const fontWeight =
    block.type === 'heading1' || block.type === 'heading2'
      ? 600
      : 400

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        {/* TODO CHECKBOX */}
        {isTodo && (
          <input
            type="checkbox"
            checked={!!block.checked}
            onChange={() => onToggleTodo(block.id)}
            style={{ marginTop: 6 }}
          />
        )}

        {/* INPUT */}
        <input
          ref={inputRef}
          value={block.content}
          placeholder={autoFocus ? 'Type something…' : ''}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'inherit',
            fontSize,
            fontWeight,
            padding: '4px 0',
            textDecoration:
              isTodo && block.checked ? 'line-through' : 'none',
            opacity: isTodo && block.checked ? 0.6 : 1,
          }}
        />
      </div>

      {/* SLASH MENU */}
      {showSlash && (
        <div style={{ position: 'absolute', top: '100%', zIndex: 20 }}>
          <SlashMenu
            query={slashQuery}
            activeIndex={activeIndex}
            onMove={dir =>
              setActiveIndex(i =>
                dir === 'up'
                  ? Math.max(i - 1, 0)
                  : i + 1
              )
            }
            onSelect={type => {
              onSelectType(block.id, type)
              resetSlash()
            }}
            onClose={resetSlash}
          />
        </div>
      )}
    </div>
  )
}
