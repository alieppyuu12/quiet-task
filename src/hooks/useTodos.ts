import { useState } from 'react'
import type { Todo } from '../types/todo'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])

  function addTodo(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    }

    setTodos(prev => [...prev, newTodo])
  }

  function toggleTodo(id: string) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  function removeTodo(id: string) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
  }
}
