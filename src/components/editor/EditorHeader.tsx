type Props = {
  title?: string
}

export function EditorHeader({ title }: Props) {
  return (
    <div className="editor-header">
      <input
        className="editor-title"
        placeholder="Untitled"
        value={title ?? ''}
        readOnly
      />
    </div>
  )
}
