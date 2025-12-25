import { TEMPLATES } from '../templates'

type Props = {
  onSelect: (template: any) => void
  onClose: () => void
}

export function TemplatePicker({ onSelect, onClose }: Props) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 48,
        right: 0,
        background: '#020617',
        border: '1px solid #1f2937',
        borderRadius: 8,
        padding: 8,
        width: 260,
        zIndex: 20,
      }}
    >
      <strong style={{ fontSize: 12, opacity: 0.7 }}>
        Templates
      </strong>

      {TEMPLATES.map(t => (
        <div
          key={t.id}
          onClick={() => onSelect(t.template)}
          style={{
            marginTop: 8,
            padding: 8,
            borderRadius: 6,
            cursor: 'pointer',
            background: '#020617',
          }}
        >
          <div style={{ fontWeight: 600 }}>{t.name}</div>
          <div style={{ fontSize: 12, opacity: 0.6 }}>
            {t.description}
          </div>
        </div>
      ))}

      <button
        onClick={onClose}
        style={{
          marginTop: 8,
          width: '100%',
          background: 'transparent',
          border: 'none',
          opacity: 0.6,
          cursor: 'pointer',
        }}
      >
        Cancel
      </button>
    </div>
  )
}
