
import { useState } from 'react'
import { useAtom, useSetAtom } from 'jotai'

import {
  dataAtom,
  addUserAtom,
  deleteUserAtom,
  editUserAtom,
  type User
} from '../../store/jotai'

const Sync = () => {
  const [data] = useAtom(dataAtom)

  const addUser = useSetAtom(addUserAtom)
  const deleteUser = useSetAtom(deleteUserAtom)
  const editUser = useSetAtom(editUserAtom)

  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [open, setOpen] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)

  const handleSubmit = () => {
    if (!name || !age) return

    if (editId !== null) {
      editUser({
        id: editId,
        name,
        age: Number(age)
      })
    } else {
      addUser({
        id: Date.now(),
        name,
        age: Number(age)
      })
    }

    setName('')
    setAge('')
    setEditId(null)
    setOpen(false)
  }

  const handleEdit = (user: User) => {
    setName(user.name)
    setAge(String(user.age))
    setEditId(user.id)
    setOpen(true)
  }

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Jotai Sync CRUD</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 px-5 py-2 rounded-lg"
        >
          Add User
        </button>
      </div>

      {open && (
        <div className="bg-slate-800 p-5 rounded-xl space-y-3">
          <h2 className="text-xl font-bold">
            {editId !== null ? 'Edit User' : 'Add User'}
          </h2>

          <input
            className="w-full p-3 rounded-lg text-black"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full p-3 rounded-lg text-black"
            placeholder="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              className="bg-green-600 px-5 py-2 rounded-lg"
            >
              Save
            </button>

            <button
              onClick={() => {
                setOpen(false)
                setEditId(null)
                setName('')
                setAge('')
              }}
              className="bg-gray-600 px-5 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {data.map((user) => (
          <div
            key={user.id}
            className="bg-slate-800 p-5 rounded-xl flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-gray-400">Age: {user.age}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(user)}
                className="bg-yellow-600 px-3 py-2 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(user.id)}
                className="bg-red-600 px-3 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Sync
