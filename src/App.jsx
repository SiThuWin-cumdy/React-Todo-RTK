import { useDispatch, useSelector } from 'react-redux'
import TodoInput from './features/todos/TodoInput.jsx'
import TodoList from './features/todos/TodoList.jsx'
import { clearCompleted, setFilter } from './features/todos/todosSlice.js'

export default function App() {
  const { items, filter } = useSelector(s => s.todos)
  const dispatch = useDispatch()

  const remaining = items.filter(t => !t.completed).length

  return (
    <div className="mx-auto max-w-2xl p-6 md:p-10">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Todo</h1>
        <button
          className="chip"
          onClick={() => document.documentElement.classList.toggle('dark')}
          title="Toggle dark mode"
        >
          🌓 Theme
        </button>
      </header>

      <div className="card space-y-6">
        <TodoInput />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm opacity-80">{remaining} item{remaining !== 1 ? 's' : ''} left</div>
          <div className="flex gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            {['all','active','completed'].map(f => (
              <button
                key={f}
                className={`px-3 py-1 rounded-lg text-sm ${filter === f ? 'bg-white dark:bg-slate-900 shadow' : ''}`}
                onClick={() => dispatch(setFilter(f))}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button className="text-sm underline opacity-80 hover:opacity-100" onClick={() => dispatch(clearCompleted())}>
            Clear completed
          </button>
        </div>

        <TodoList filter={filter} />
      </div>

      <footer className="mt-6 text-center text-xs opacity-70">
        Double‑click a todo to edit • Data persists in localStorage
      </footer>
    </div>
  )
}
