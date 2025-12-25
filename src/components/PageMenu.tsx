import { useEffect, useRef } from 'react'
import type { Page } from '../types/page'

type Props = {
  page: Page
  onClose: () => void
  onToggleFavorite: () => void
  onMovePrivate: () => void
  onMoveWorkspace: () => void
  onDelete: () => void
}

export function PageMenu({
  page,
  onClose,
  onToggleFavorite,
  onMovePrivate,
  onMoveWorkspace,
  onDelete,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) {
        onClose()
      }
    }
    window.addEventListener('mousedown', onClickOutside)
    return () =>
      window.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        top: 44,
        right: 0,
        width: 220,
        background: '#020617',
        border: '1px solid #1f2937',
        borderRadius: 8,
        padding: 6,
        zIndex: 20,
      }}
    >
      <MenuItem onClick={onToggleFavorite}>
        {page.isFavorite ? '⭐ Remove Favorite' : '⭐ Add Favorite'}
      </MenuItem>

      <Divider />

      <MenuItem onClick={onMovePrivate}>
        🔒 Move to Private
      </MenuItem>

      <MenuItem onClick={onMoveWorkspace}>
        🗂 Move to Personal
      </MenuItem>

      <Divider />

      <MenuItem danger onClick={onDelete}>
        🗑 Delete Page
      </MenuItem>
    </div>
  )
}

function MenuItem({
  children,
  onClick,
  danger,
}: {
  children: React.ReactNode
  onClick: () => void
  danger?: boolean
}) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '8px 10px',
        borderRadius: 6,
        cursor: 'pointer',
        color: danger ? '#ef4444' : 'inherit',
      }}
    >
      {children}
    </div>
  )
}

function Divider() {
  return (
    <div
      style={{
        height: 1,
        background: '#1f2937',
        margin: '6px 0',
      }}
    />
  )
}
