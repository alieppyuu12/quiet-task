import type { Todo } from '../types/todo'

type Props = {
  todo: Todo
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TodoItem({ todo, onToggle, onRemove }: Props) {
  return (
    <li className="todo-item">
      <span
        className={`todo-title ${todo.completed ? 'completed' : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.title}
      </span>
      <button
        className="todo-remove"
        onClick={() => onRemove(todo.id)}
      >
        ❌
      </button>
    </li>
  )
}
