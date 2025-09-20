import { useDispatch, useSelector } from 'react-redux'
import { toggleTodo, deleteTodo, renameTodo } from './todosSlice.js'
import { useState } from 'react'

function TodoItem({ todo }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)

  const submitRename = () => {
    const t = title.trim()
    if (t && t !== todo.title) dispatch(renameTodo({ id: todo.id, title: t }))
    setEditing(false)
  }

  return (
    <li className="group flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
        className="size-5 accent-slate-800"
      />
      {editing ? (
        <input
          autoFocus
          className="input flex-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={submitRename}
          onKeyDown={(e) => e.key === 'Enter' && submitRename()}
        />
      ) : (
        <span
          className={`flex-1 ${todo.completed ? 'line-through opacity-60' : ''}`}
          onDoubleClick={() => setEditing(true)}
          title="Double‑click to edit"
        >
          {todo.title}
        </span>
      )}
      <button
        className="opacity-0 group-hover:opacity-100 transition-opacity text-sm"
        onClick={() => dispatch(deleteTodo(todo.id))}
        title="Delete"
      >
        ✕
      </button>
    </li>
  )
}

export default function TodoList({ filter }) {
  const items = useSelector(s => s.todos.items)
  const list = items.filter(t =>
    filter === 'active' ? !t.completed :
    filter === 'completed' ? t.completed : true
  )

  if (!list.length) {
    return <p className="text-sm opacity-70 text-center py-8">No todos here — add something!</p>
  }

  return (
    <ul className="space-y-2">
      {list.map(t => <TodoItem key={t.id} todo={t} />)}
    </ul>
  )
}
