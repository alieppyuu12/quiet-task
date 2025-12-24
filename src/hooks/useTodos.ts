import { useEffect, useState } from 'react'
import type { Todo } from '../types/todo'

const STORAGE_KEY = 'quiet-task.todos'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      setTodos(JSON.parse(raw))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(title: string) {
    if (!title.trim()) return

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
