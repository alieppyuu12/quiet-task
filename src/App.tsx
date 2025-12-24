import { useTodos } from './hooks/useTodos'

function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos()

  return (
    <div style={{ padding: 20 }}>
      <h1>Quiet Task</h1>

      <button onClick={() => addTodo('Belajar React dengan benar')}>
        Add Todo
      </button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                cursor: 'pointer',
                textDecoration: todo.completed ? 'line-through' : 'none',
              }}
            >
              {todo.title}
            </span>

            <button onClick={() => removeTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
