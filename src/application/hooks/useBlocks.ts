import { useEffect, useState } from 'react'

import type { Block, BlockType } from '@/domain/entities/Block'

type CreateBlockInput = {
  pageId: string
  type: BlockType
  content?: string
  checked?: boolean
}

export function useBlocks(pageId: string) {
  const [blocks, setBlocks] = useState<Block[]>([])

  useEffect(() => {
    setBlocks([])
  }, [pageId])

  function createBlock(input: CreateBlockInput) {
    setBlocks(prev => {
      const nextOrder =
        prev.length > 0
          ? Math.max(...prev.map(b => b.order)) + 1
          : 0

      const block: Block = {
        id: crypto.randomUUID(),
        pageId: input.pageId,
        type: input.type,
        content: input.content ?? '',
        checked: input.checked,
        order: nextOrder,
      }

      return [...prev, block]
    })
  }

  function updateBlockContent(blockId: string, content: string) {
    setBlocks(prev =>
      prev.map(b =>
        b.id === blockId ? { ...b, content } : b
      )
    )
  }

  function toggleTodo(blockId: string) {
    setBlocks(prev =>
      prev.map(b =>
        b.id === blockId
          ? { ...b, checked: !b.checked }
          : b
      )
    )
  }

  function reorderBlock(blockId: string, targetId: string) {
    setBlocks(prev => {
      const block = prev.find(b => b.id === blockId)
      const target = prev.find(b => b.id === targetId)

      if (!block || !target) return prev

      const others = prev
        .filter(b => b.id !== blockId)
        .sort((a, b) => a.order - b.order)

      const targetIndex = others.findIndex(b => b.id === targetId)
      const reordered = [...others]
      reordered.splice(targetIndex, 0, block)

      return reordered.map((b, index) => ({
        ...b,
        order: index,
      }))
    })
  }

  function removeBlock(blockId: string) {
    setBlocks(prev =>
      prev.filter(b => b.id !== blockId)
    )
  }

  return {
    blocks,

    createBlock,
    updateBlockContent,
    toggleTodo,
    reorderBlock,
    removeBlock,
  }
}
