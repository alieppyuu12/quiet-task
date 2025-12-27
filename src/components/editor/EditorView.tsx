type Props = {
  pageId: string
}

export function EditorView({ pageId }: Props) {
  return (
    <div style={{ padding: 48 }}>
      <h1>Page: {pageId}</h1>
    </div>
  )
}
