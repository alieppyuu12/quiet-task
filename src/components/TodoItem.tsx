import type { Todo } from '../types/todo'

type Props = {
  todo: Todo
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <li style={{ marginBottom: 8 }}>
      <span
        onClick={() => onToggle(todo.id)}
        style={{
          cursor: 'pointer',
          textDecoration: todo.completed ? 'line-through' : 'none',
        }}
      >
        {todo.title}
      </span>

      <button onClick={() => onRemove(todo.id)} style={{ marginLeft: 8 }}>
        ❌
      </button>
    </li>
  )
}
