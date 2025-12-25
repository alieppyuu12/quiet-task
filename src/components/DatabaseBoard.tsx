import type { Page } from '../types/page'

type Props = {
  database: Page
  rows: Page[]
  onSelectRow: (id: string) => void
  onUpdateProperty: (
    pageId: string,
    key: string,
    value: any
  ) => void
}

export function DatabaseBoard({
  database,
  rows,
  onSelectRow,
  onUpdateProperty,
}: Props) {
  const activeView = database.views?.find(
    v => v.id === database.activeViewId
  )

  const groupBy = activeView?.options?.groupBy
  if (!groupBy) return null

  function onDragStart(
    e: React.DragEvent,
    pageId: string
  ) {
    e.dataTransfer.setData('text/plain', pageId)
  }

  // ===== INIT GROUPS (KOLOM KOSONG TETAP MUNCUL) =====
  const groups: Record<string, Page[]> = {}

  const schemaProp = database.schema?.[groupBy]
  const options =
    schemaProp && schemaProp.type === 'select'
      ? schemaProp.options
      : []

  // pastikan semua kolom ada
  options.forEach(opt => {
    groups[opt] = []
  })

  // masukkan row ke kolom
  rows.forEach(row => {
    const raw = row.properties?.[groupBy]
    const key =
      raw && raw.type === 'select'
        ? String(raw.value)
        : options[0] ?? 'unset'

    if (!groups[key]) groups[key] = []
    groups[key].push(row)
  })

  return (
    <div style={{ display: 'flex', gap: 16 }}>
      {Object.entries(groups).map(([key, items]) => (
        <div
          key={key}
          style={{ width: 240 }}
          onDragOver={e => e.preventDefault()}
          onDrop={e => {
            const pageId =
              e.dataTransfer.getData('text/plain')
            if (!pageId) return

            onUpdateProperty(pageId, groupBy, {
              type: 'select',
              value: key,
            })
          }}
        >
          <h4 style={{ marginBottom: 8 }}>{key}</h4>

          {items.map(row => (
            <div
              key={row.id}
              draggable
              onDragStart={e =>
                onDragStart(e, row.id)
              }
              onClick={() => onSelectRow(row.id)}
              style={{
                padding: 8,
                background: '#111827',
                borderRadius: 6,
                marginBottom: 8,
                cursor: 'grab',
              }}
            >
              {row.title}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
