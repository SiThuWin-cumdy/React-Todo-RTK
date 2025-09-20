import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from './todosSlice.js'

export default function TodoInput() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submit = (e) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    dispatch(addTodo(t))
    setText('')
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        className="input flex-1"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn" type="submit">Add</button>
    </form>
  )
}
