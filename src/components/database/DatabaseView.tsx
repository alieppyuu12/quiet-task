import { useState } from 'react'
import { DatabaseHeader } from './DatabaseHeader'
import { DatabaseTable } from './DatabaseTable'
import { DatabaseBoard } from './DatabaseBoard'
import './database.css'

type ViewType = 'table' | 'board'

export function DatabaseView() {
  const [view, setView] = useState<ViewType>('table')

  return (
    <div className="database">
      <DatabaseHeader view={view} onChangeView={setView} />

      <div className="database-content">
        {view === 'table' ? <DatabaseTable /> : <DatabaseBoard />}
      </div>
    </div>
  )
}
