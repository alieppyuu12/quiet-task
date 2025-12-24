import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TodoList } from './components/TodoList'

function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos()
  const [value, setValue] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    addTodo(value)
    setValue('')
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Quiet Task</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="What needs to be done?"
          style={{ padding: 8, width: '70%' }}
        />
        <button style={{ padding: 8, marginLeft: 8 }}>Add</button>
      </form>

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onRemove={removeTodo}
      />
    </div>
  )
}

export default App
