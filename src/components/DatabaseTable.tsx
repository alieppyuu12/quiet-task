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

export function DatabaseTable({
  database,
  rows,
  onSelectRow,
  onUpdateProperty,
}: Props) {
  const schema = database.schema || {}

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `240px repeat(${Object.keys(schema).length}, 160px)`,
          borderBottom: '1px solid #1f2937',
          paddingBottom: 8,
          marginBottom: 8,
          fontWeight: 600,
          opacity: 0.8,
        }}
      >
        <div>Title</div>
        {Object.keys(schema).map(key => (
          <div key={key}>{key}</div>
        ))}
      </div>

      {rows.map(row => (
        <div
          key={row.id}
          onClick={() => onSelectRow(row.id)}
          style={{
            display: 'grid',
            gridTemplateColumns: `240px repeat(${Object.keys(schema).length}, 160px)`,
            padding: '8px 0',
            borderBottom: '1px solid #111827',
            cursor: 'pointer',
          }}
        >
          <div>{row.title}</div>

          {Object.entries(schema).map(([key, def]) => {
            const value = row.properties?.[key]?.value ?? ''

            if (def.type === 'select') {
              return (
                <select
                  key={key}
                  value={value}
                  onChange={e =>
                    onUpdateProperty(row.id, key, {
                      type: 'select',
                      value: e.target.value,
                    })
                  }
                  onClick={e => e.stopPropagation()}
                >
                  {def.options.map(opt => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )
            }

            if (def.type === 'date') {
            const raw = row.properties?.[key]

            const dateValue =
                raw && raw.type === 'date' && typeof raw.value === 'number'
                ? new Date(raw.value).toISOString().slice(0, 10)
                : ''

            return (
                <input
                key={key}
                type="date"
                value={dateValue}
                onChange={e =>
                    onUpdateProperty(row.id, key, {
                    type: 'date',
                    value: e.target.value
                        ? Date.parse(e.target.value)
                        : null,
                    })
                }
                onClick={e => e.stopPropagation()}
                />
            )
            }


            return <div key={key} />
          })}
        </div>
      ))}
    </div>
  )
}
