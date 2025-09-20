import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [
    { id: '1', title: 'Try the app', completed: true },
    { id: '2', title: 'Add your first real todo', completed: false },
  ],
  filter: 'all', // 'all' | 'active' | 'completed'
}

const slice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(title) {
        return { payload: { id: nanoid(), title: title.trim(), completed: false } }
      }
    },
    toggleTodo(state, action) {
      const t = state.items.find(i => i.id === action.payload)
      if (t) t.completed = !t.completed
    },
    deleteTodo(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    clearCompleted(state) {
      state.items = state.items.filter(i => !i.completed)
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
    renameTodo(state, action) {
      const { id, title } = action.payload
      const t = state.items.find(i => i.id === id)
      if (t) t.title = title.trim()
    }
  }
})

export const { addTodo, toggleTodo, deleteTodo, clearCompleted, setFilter, renameTodo } = slice.actions
export default slice.reducer
