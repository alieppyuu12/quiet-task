type Props = {
  view: 'table' | 'board'
  onChangeView: (view: 'table' | 'board') => void
}

export function DatabaseHeader({ view, onChangeView }: Props) {
  return (
    <div className="database-header">
      <button
        className={view === 'table' ? 'active' : ''}
        onClick={() => onChangeView('table')}
      >
        Table
      </button>

      <button
        className={view === 'board' ? 'active' : ''}
        onClick={() => onChangeView('board')}
      >
        Board
      </button>
    </div>
  )
}
