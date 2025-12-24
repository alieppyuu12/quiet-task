import { useEffect, useRef, useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TodoList } from './components/TodoList'
import './App.css'

type Filter = 'all' | 'active' | 'completed'

function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos()
  const [value, setValue] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    addTodo(value)
    setValue('')
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="app">
      <h1>Quiet Task</h1>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="todo-input"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button className="todo-add">Add</button>
      </form>

      <div className="filters">
        {(['all', 'active', 'completed'] as Filter[]).map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onRemove={removeTodo}
      />
    </div>
  )
}

export default App
