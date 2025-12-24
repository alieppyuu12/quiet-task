import type { Todo } from '../types/todo'
import { TodoItem } from './Todoitem'

type Props = {
  todos: Todo[]
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TodoList({ todos, onToggle, onRemove }: Props) {
  if (todos.length === 0) {
    return <p>No tasks yet.</p>
  }

  return (
    <ul style={{ marginTop: 20 }}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      ))}
    </ul>
  )
}
