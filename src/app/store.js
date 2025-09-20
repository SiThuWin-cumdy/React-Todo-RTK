import { configureStore } from '@reduxjs/toolkit'
import todosReducer from '../features/todos/todosSlice.js'

// Persist to localStorage
const PERSIST_KEY = 'todo-app-state-v1'

const preloadedState = (() => {
  try {
    const raw = localStorage.getItem(PERSIST_KEY)
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
})()

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  preloadedState,
})

// Save on changes (basic throttle)
let ticking = false
store.subscribe(() => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const state = store.getState()
    try {
      localStorage.setItem(PERSIST_KEY, JSON.stringify({ todos: state.todos }))
    } catch {}
    ticking = false
  })
})
