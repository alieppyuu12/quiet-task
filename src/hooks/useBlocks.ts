import { useEffect, useState } from 'react'
import type { Block } from '../types/block'

function storageKey(pageId: string) {
  return `qt.page.${pageId}.blocks`
}

export function useBlocks(pageId: string | null) {
  const [blocks, setBlocks] = useState<Block[]>([])

  // ✅ LOAD (SATU-SATUNYA)
  useEffect(() => {
    if (!pageId) {
      setBlocks([])
      return
    }

    const raw = localStorage.getItem(storageKey(pageId))
    const loaded: Block[] = raw ? JSON.parse(raw) : []

    // auto-create FIRST block (sekali per page)
    if (loaded.length === 0) {
      loaded.push({
        id: crypto.randomUUID(),
        pageId,
        type: 'paragraph',
        content: '',
        order: 0,
      })
    }

    setBlocks(loaded)
  }, [pageId])

  // ✅ SAVE
  useEffect(() => {
    if (!pageId) return
    localStorage.setItem(
      storageKey(pageId),
      JSON.stringify(blocks)
    )
  }, [blocks, pageId])

  function addBlock(block: Block) {
    setBlocks(prev => [...prev, block])
  }

  function updateBlock(id: string, content: string) {
    setBlocks(prev =>
      prev.map(b =>
        b.id === id ? { ...b, content } : b
      )
    )
  }

  function updateBlockType(id: string, type: Block['type']) {
    setBlocks(prev =>
      prev.map(b =>
        b.id === id
          ? { ...b, type, content: '' }
          : b
      )
    )
  }

  function toggleTodo(id: string) {
    setBlocks(prev =>
      prev.map(b =>
        b.id === id
          ? { ...b, checked: !b.checked }
          : b
      )
    )
  }

  function insertBlockAfter(id: string) {
    setBlocks(prev => {
      const index = prev.findIndex(b => b.id === id)
      if (index === -1) return prev

      const newBlock: Block = {
        id: crypto.randomUUID(),
        pageId: prev[index].pageId,
        type: 'paragraph',
        content: '',
        order: Date.now(),
      }

      const next = [...prev]
      next.splice(index + 1, 0, newBlock)
      return next
    })
  }

  function removeBlock(id: string) {
    setBlocks(prev => prev.filter(b => b.id !== id))
  }

  return {
    blocks,
    addBlock,
    updateBlock,
    updateBlockType,
    insertBlockAfter,
    removeBlock,
    toggleTodo,
  }
}
