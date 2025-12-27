'use client'

import { useState } from 'react'

type Props = {
  value: string
  onChange: (value: string) => void
}

export function PageTitle({ value, onChange }: Props) {
  const [text, setText] = useState(value)

  return (
    <input
      className="page-title"
      value={text}
      placeholder="Untitled"
      onChange={e => {
        setText(e.target.value)
        onChange(e.target.value)
      }}
    />
  )
}
