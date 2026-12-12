import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState, AppDispatch } from './store/store'

import {
  addUser,
  deleteUser,
  editUser
} from './store/todoSlice'

const App = () => {

  const data = useSelector((state: RootState) => state.todo.data)
  const dispatch = useDispatch<AppDispatch>()

  const [openAdd, setOpenAdd] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)

  const [name, setName] = useState('')
  const [age, setAge] = useState('')

  const [editName, setEditName] = useState('')
  const [editAge, setEditAge] = useState('')
  const [id, setId] = useState<number | null>(null)

  return (
    <div className="p-5 flex flex-col gap-5">

      <button onClick={() => setOpenAdd(true)}>
        ADD USER
      </button>

      {/* READ */}
      <div className="flex gap-5">
        {data.map(el => (
          <div key={el.id} className="border p-3 rounded-xl">

            <h1>Name: {el.name}</h1>
            <h1>Age: {el.age}</h1>

            {/* DELETE */}
            <button onClick={() => dispatch(deleteUser(el.id))}>
              Delete
            </button>

            {/* OPEN EDIT */}
            <button onClick={() => {
              setOpenEdit(true)
              setId(el.id)
              setEditName(el.name)
              setEditAge(el.age)
            }}>
              Edit
            </button>

          </div>
        ))}
      </div>

      {/* ADD */}
      {openAdd && (
        <form onSubmit={(e) => {
          e.preventDefault()

          dispatch(addUser({
            id: Date.now(),
            name,
            age
          }))

          setName('')
          setAge('')
          setOpenAdd(false)
        }}>

          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <button type="submit">Save</button>
        </form>
      )}

      {/* EDIT */}
      {openEdit && (
        <form onSubmit={(e) => {
          e.preventDefault()

          if (id === null) return

          dispatch(editUser({
            id,
            name: editName,
            age: editAge
          }))

          setOpenEdit(false)
        }}>

          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />

          <input
            value={editAge}
            onChange={(e) => setEditAge(e.target.value)}
          />

          <button type="submit">Save</button>
        </form>
      )}

    </div>
  )
}

export default App