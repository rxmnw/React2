
import React, { useEffect, useState } from 'react'
import { useData } from '../../store/zustand'

const Async = () => {
  const {
    data,
    loading,
    error,
    getData,
    addUserAsync,
    editUserAsync,
    deleteUserAsync
  } = useData()

  const [open, setOpen] = useState(false)
  const [edit, setEdit] = useState(false)

  const [id, setId] = useState(0)
  const [name, setName] = useState('')
  const [age, setAge] = useState(0)
  const [status, setStatus] = useState(true)

  useEffect(() => {
    getData()
  }, [])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (edit) {
      editUserAsync({
        id,
        name,
        age,
        status,
        createdAt: ''
      })
    } else {
      addUserAsync({
        id: 0,
        name,
        age,
        status,
        createdAt: ''
      })
    }

    setOpen(false)
    setName('')
    setAge(0)
    setStatus(true)
  }

  function handleEdit(user: any) {
    setId(user.id)
    setName(user.name)
    setAge(user.age)
    setStatus(user.status)
    setEdit(true)
    setOpen(true)
  }

  function handleAdd() {
    setEdit(false)
    setName('')
    setAge(0)
    setStatus(true)
    setOpen(true)
  }

  if (loading) return <h1>Loading...</h1>

  if (error) return <h1>{error}</h1>

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold mb-5">
        Zustand Async CRUD
      </h1>

      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add User
      </button>

      {open && (
        <form onSubmit={handleSubmit} className="my-5 flex gap-3">

          <input
            className="border p-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="border p-2"
            type="number"
            placeholder="Age (optional)"
            value={age || ''}
            onChange={(e) => setAge(Number(e.target.value))}
          />

          <select
            value={status.toString()}
            onChange={(e) => setStatus(e.target.value === 'true')}
            className="border p-2"
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>

          <button
            className="bg-green-600 text-white p-2 rounded"
          >
            {edit ? 'Save' : 'Add'}
          </button>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="bg-gray-500 text-white p-2 rounded"
          >
            Cancel
          </button>

        </form>
      )}

      <div className="mt-5">

        {data.map((e) => (
          <div
            key={e.id}
            className="border p-4 mb-3 rounded flex justify-between items-center"
          >

            <div>
              <h2>{e.name}</h2>
              <p>Age: {e.age}</p>
              <p>Status: {e.status ? 'Active' : 'Inactive'}</p>
            </div>

            <div className="flex gap-2">

              <button
                onClick={() => handleEdit(e)}
                className="bg-yellow-500 p-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUserAsync(e.id)}
                className="bg-red-600 text-white p-2 rounded"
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

export default Async
